const express = require("express");
const cors = require("cors");
const { body, validationResult } = require("express-validator");
const pool = require("./db");
const {
    router: authRouter,
    authenticateToken,
    authorizeAdmin
} = require("./auth");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean)
}));

app.use(express.json());
app.use("/api/auth", authRouter);

app.use("/api/products", authenticateToken);

app.use("/api/products", (req, res, next) => {
    if (["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
        return authorizeAdmin(req, res, next);
    }

    next();
});

// Product validation
const productValidation = [
    body("name")
        .isString()
        .trim()
        .isLength({ min: 3, max: 150 })
        .withMessage("Product name must contain 3 to 150 characters"),

    body("category")
        .isIn(["Blazers", "Dresses", "Tops", "Jackets"])
        .withMessage("Invalid product category"),

    body("price")
        .isFloat({ gt: 0, max: 99999999.99 })
        .withMessage("Price must be a positive valid number"),

    body("stock")
        .isInt({ min: 0, max: 2147483647 })
        .withMessage("Stock must be a non-negative integer"),

    body("image")
        .isIn([
            "/images/blazer.jpg",
            "/images/dress.jpg",
            "/images/shirt.jpg",
            "/images/jacket.jpg",
            "/images/floral-dress.jpg",
            "/images/top.jpg"
        ])
        .withMessage("Invalid product image")
];

function validateProduct(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            error: "Validation failed",
            details: errors.array().map(error => error.msg)
        });
    }

    next();
}

function validateId(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
        return res.status(400).json({
            error: "Invalid product ID"
        });
    }

    next();
}

// Format PostgreSQL numeric price
function formatProduct(product) {
    return {
        ...product,
        price: Number(product.price)
    };
}

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "VOGUEVA Product API is running",
        database: "PostgreSQL"
    });
});

// READ - Get all products with filtering and sorting
app.get("/api/products", async (req, res, next) => {
    try {
        const { category, search, minPrice, maxPrice, sort } = req.query;

        let query = "SELECT * FROM products WHERE 1=1";
        const values = [];

        if (category) {
            values.push(category);
            query += ` AND category = $${values.length}`;
        }

        if (search) {
            values.push(`%${search}%`);
            query += ` AND name ILIKE $${values.length}`;
        }

        if (minPrice !== undefined) {
            if (
                typeof minPrice !== "string" ||
                minPrice.trim() === "" ||
                !Number.isFinite(Number(minPrice)) ||
                Number(minPrice) < 0
            ) {
                return res.status(400).json({
                    error: "Invalid minimum price"
                });
            }

            values.push(Number(minPrice));
            query += ` AND price >= $${values.length}`;
        }

        if (maxPrice !== undefined) {
            if (
                typeof maxPrice !== "string" ||
                maxPrice.trim() === "" ||
                !Number.isFinite(Number(maxPrice)) ||
                Number(maxPrice) < 0
            ) {
                return res.status(400).json({
                    error: "Invalid maximum price"
                });
            }

            values.push(Number(maxPrice));
            query += ` AND price <= $${values.length}`;
        }

        if (
            minPrice !== undefined &&
            maxPrice !== undefined &&
            Number(minPrice) > Number(maxPrice)
        ) {
            return res.status(400).json({
                error: "Minimum price cannot exceed maximum price"
            });
        }

        const sorting = new Map([
            ["price_asc", "price ASC"],
            ["price_desc", "price DESC"],
            ["name_asc", "name ASC"],
            ["stock_desc", "stock DESC"]
        ]);

        query += " ORDER BY " + (sorting.get(sort) || "id ASC");

        const result = await pool.query(query, values);

        res.status(200).json({
            data: result.rows.map(formatProduct)
        });
    } catch (error) {
        next(error);
    }
});

// GET - Inventory summary
app.get("/api/products/summary", async (req, res, next) => {
    try {
        const result = await pool.query(`
            SELECT
                COUNT(*) AS total_products,
                COALESCE(SUM(stock), 0) AS total_stock,
                COALESCE(ROUND(AVG(price), 2), 0) AS average_price,
                COALESCE(SUM(price * stock), 0) AS inventory_value
            FROM products
        `);

        const summary = result.rows[0];

        res.status(200).json({
            data: {
                total_products: Number(summary.total_products),
                total_stock: Number(summary.total_stock),
                average_price: Number(summary.average_price),
                inventory_value: Number(summary.inventory_value)
            }
        });
    } catch (error) {
        next(error);
    }
});

// READ - Get single product
app.get("/api/products/:id", validateId, async (req, res, next) => {
    try {
        const result = await pool.query(
            "SELECT * FROM products WHERE id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        res.status(200).json({
            data: formatProduct(result.rows[0])
        });
    } catch (error) {
        next(error);
    }
});

// CREATE - Add new product
app.post(
    "/api/products",
    productValidation,
    validateProduct,
    async (req, res, next) => {
        try {
            const { name, category, price, stock, image } = req.body;

            const result = await pool.query(
                `INSERT INTO products
                (name, category, price, stock, image)
                VALUES ($1, $2, $3, $4, $5)
                RETURNING *`,
                [name, category, price, stock, image]
            );

            res.status(201).json({
                message: "Product created successfully",
                data: formatProduct(result.rows[0])
            });
        } catch (error) {
            next(error);
        }
    }
);

// UPDATE - Edit existing product
app.put(
    "/api/products/:id",
    validateId,
    productValidation,
    validateProduct,
    async (req, res, next) => {
        try {
            const { name, category, price, stock, image } = req.body;

            const result = await pool.query(
                `UPDATE products
                SET name = $1,
                    category = $2,
                    price = $3,
                    stock = $4,
                    image = $5
                WHERE id = $6
                RETURNING *`,
                [name, category, price, stock, image, req.params.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({
                    error: "Product not found"
                });
            }

            res.status(200).json({
                message: "Product updated successfully",
                data: formatProduct(result.rows[0])
            });
        } catch (error) {
            next(error);
        }
    }
);

// DELETE - Remove product
app.delete("/api/products/:id", validateId, async (req, res, next) => {
    try {
        const result = await pool.query(
            "DELETE FROM products WHERE id = $1 RETURNING *",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            data: formatProduct(result.rows[0])
        });
    } catch (error) {
        next(error);
    }
});

// Unknown route
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Global error handler
app.use((error, req, res, next) => {
    console.error(error.message);

    res.status(error.status === 400 ? 400 : 500).json({
        error: error.status === 400
            ? "Invalid request"
            : "Internal server error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`VOGUEVA API running at http://localhost:${PORT}`);
    console.log("Using PostgreSQL Database");
});
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// VOGUEVA Product Data (In-Memory Storage)
let products = [
  {
    id: 1,
    name: "Classic Beige Blazer",
    category: "Blazers",
    price: 2499,
    stock: 12,
    image: "/images/blazer.jpg"
  },
  {
    id: 2,
    name: "Midnight Satin Dress",
    category: "Dresses",
    price: 2999,
    stock: 0,
    image: "/images/dress.jpg"
  },
  {
    id: 3,
    name: "Ivory Elegant Shirt",
    category: "Tops",
    price: 1499,
    stock: 15,
    image: "/images/shirt.jpg"
  },
  {
    id: 4,
    name: "Classic Brown Jacket",
    category: "Jackets",
    price: 3499,
    stock: 8,
    image: "/images/jacket.jpg"
  },
  {
    id: 5,
    name: "Timeless Floral Dress",
    category: "Dresses",
    price: 2299,
    stock: 10,
    image: "/images/floral-dress.jpg"
  },
  {
    id: 6,
    name: "Elegant Satin Top",
    category: "Tops",
    price: 1299,
    stock: 6,
    image: "/images/top.jpg"
  }
];

let nextId = 7;


// Health Check API
app.get("/", (req, res) => {
  res.status(200).json({
    message: "VOGUEVA Product API is running"
  });
});

// READ - Get All Products
app.get("/api/products", (req, res) => {
  res.status(200).json({
    data: products
  });
});

// READ - Get Single Product
app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Product ID must be a positive integer"
    });
  }

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      error: "Product not found"
    });
  }

  res.status(200).json({ data: product });
});

// CREATE - Add New Product
app.post("/api/products", (req, res) => {
  const errors = validateProduct(req.body);

  if (errors.length) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors
    });
  }

  const { name, category, price, stock, image } = req.body;

  const product = {
    id: nextId++,
    name: name.trim(),
    category: category.trim(),
    price,
    stock,
    image: image.trim()
  };

  products.push(product);

  res.status(201).json({
    message: "Product created successfully",
    data: product
  });
});

// UPDATE - Update Existing Product
app.put("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Product ID must be a positive integer"
    });
  }

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      error: "Product not found"
    });
  }

  const errors = validateProduct(req.body);

  if (errors.length) {
    return res.status(400).json({
      error: "Validation failed",
      details: errors
    });
  }

  const { name, category, price, stock, image } = req.body;

  product.name = name.trim();
  product.category = category.trim();
  product.price = price;
  product.stock = stock;
  product.image = image.trim();

  res.status(200).json({
    message: "Product updated successfully",
    data: product
  });
});

// DELETE - Remove Product
app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Product ID must be a positive integer"
    });
  }

  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Product not found"
    });
  }

  const deleted = products.splice(index, 1)[0];

  res.status(200).json({
    message: "Product deleted successfully",
    data: deleted
  });
});


// Product Request Validation
function validateProduct(body) {
  const { name, category, price, stock, image } = body || {};
  const errors = [];

  const allowedCategories = [
    "Blazers",
    "Dresses",
    "Tops",
    "Jackets"
  ];

  // Validate Product Name
  if (typeof name !== "string" || name.trim().length < 3) {
    errors.push(
      "Product name must contain at least 3 characters"
    );
  }

  // Validate Category
  if (
    typeof category !== "string" ||
    !allowedCategories.includes(category.trim())
  ) {
    errors.push(
      "Category must be Blazers, Dresses, Tops or Jackets"
    );
  }

  // Validate Price
  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    errors.push(
      "Price must be a number greater than 0"
    );
  }

  // Validate Stock
  if (!Number.isInteger(stock) || stock < 0) {
    errors.push(
      "Stock must be a non-negative integer"
    );
  }

  // Validate Image Path
  if (
    typeof image !== "string" ||
    !/^\/images\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(image.trim())
  ) {
    errors.push(
      "Image must be a valid local product image path"
    );
  }

  return errors;
}


// Handle Unknown API Endpoints
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
    path: req.originalUrl
  });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid JSON request body"
    });
  }

  res.status(500).json({
    error: "Internal server error"
  });
});

// Start VOGUEVA Backend Server
app.listen(PORT, () => {
  console.log(
    `VOGUEVA Product API running at http://localhost:${PORT}`
  );
});

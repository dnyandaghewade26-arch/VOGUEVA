CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL
        CHECK (LENGTH(TRIM(name)) >= 3),
    category VARCHAR(50) NOT NULL
        CHECK (category IN ('Blazers', 'Dresses', 'Tops', 'Jackets')),
    price NUMERIC(10,2) NOT NULL
        CHECK (price > 0),
    stock INTEGER NOT NULL
        CHECK (stock >= 0),
    image VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_products_name
ON products(name);

CREATE INDEX IF NOT EXISTS idx_products_category
ON products(category);

CREATE INDEX IF NOT EXISTS idx_products_price
ON products(price);
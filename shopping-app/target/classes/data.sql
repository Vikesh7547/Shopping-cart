-- Seed default categories (idempotent - skips if name already exists)
INSERT INTO categories (name, description) VALUES ('Electronics', 'Smartphones, laptops, tablets, and other electronic devices') ON CONFLICT (name) DO NOTHING;
INSERT INTO categories (name, description) VALUES ('Clothing', 'Men''s and women''s apparel, shoes, and accessories') ON CONFLICT (name) DO NOTHING;
INSERT INTO categories (name, description) VALUES ('Books', 'Fiction, non-fiction, textbooks, and e-books') ON CONFLICT (name) DO NOTHING;
INSERT INTO categories (name, description) VALUES ('Home & Kitchen', 'Furniture, appliances, cookware, and home decor') ON CONFLICT (name) DO NOTHING;
INSERT INTO categories (name, description) VALUES ('Sports & Outdoors', 'Fitness equipment, sportswear, and outdoor gear') ON CONFLICT (name) DO NOTHING;
INSERT INTO categories (name, description) VALUES ('Toys & Games', 'Board games, puzzles, action figures, and kids'' toys') ON CONFLICT (name) DO NOTHING;

-- Seed predefined product images (idempotent - skips if url already exists)
INSERT INTO product_images (label, url) VALUES ('Laptop', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Smartphone', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Camera', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Watch', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Sneakers', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Backpack', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Sunglasses', 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('T-Shirt', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Book', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Coffee Maker', 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Desk Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Basketball', 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Guitar', 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400') ON CONFLICT (url) DO NOTHING;
INSERT INTO product_images (label, url) VALUES ('Plant', 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400') ON CONFLICT (url) DO NOTHING;

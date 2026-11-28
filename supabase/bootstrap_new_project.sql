-- ============================================================================
-- QR Menu SaaS — Complete Fresh Database Bootstrap Script
-- Run this once in your NEW Supabase Project -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. CAFES TABLE
CREATE TABLE IF NOT EXISTS cafes (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  phone TEXT,
  logo_url TEXT,
  theme_color TEXT DEFAULT '#00f2fe',
  table_count INTEGER DEFAULT 10,
  admin_username TEXT UNIQUE,
  admin_password TEXT DEFAULT 'admin123',
  activation_key TEXT UNIQUE,
  is_activated BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '1 year'),
  footer_message TEXT,
  font_family TEXT DEFAULT 'Outfit',
  logo_placement TEXT DEFAULT 'left_header',
  table_merges JSONB DEFAULT '[]'::jsonb,
  qr_domain TEXT DEFAULT 'https://qr-menu-saas-dun.vercel.app',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. MENU ITEMS TABLE
CREATE TABLE IF NOT EXISTS menu_items (
  id BIGSERIAL PRIMARY KEY,
  cafe_id BIGINT NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT DEFAULT 'General',
  price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  description TEXT,
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  availability_status TEXT DEFAULT 'available',
  is_veg BOOLEAN DEFAULT TRUE,
  portion_options JSONB DEFAULT '[]'::jsonb,
  stock INTEGER,
  low_stock_threshold INTEGER,
  stock_unit TEXT DEFAULT 'pcs',
  recipe JSONB DEFAULT '[]'::jsonb,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_menu_items_cafe ON menu_items(cafe_id);

-- 3. ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  cafe_id BIGINT NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  table_number TEXT NOT NULL DEFAULT '1',
  items TEXT NOT NULL DEFAULT '',
  total_price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_cafe_status ON orders(cafe_id, status);

-- 4. WAITER CALLS TABLE
CREATE TABLE IF NOT EXISTS waiter_calls (
  id BIGSERIAL PRIMARY KEY,
  cafe_id BIGINT REFERENCES cafes(id) ON DELETE CASCADE,
  table_number INT NOT NULL,
  reason TEXT DEFAULT 'General Assistance',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_waiter_calls_cafe_status ON waiter_calls(cafe_id, status);

-- 5. CAFE STAFF TABLE
CREATE TABLE IF NOT EXISTS cafe_staff (
  id BIGSERIAL PRIMARY KEY,
  cafe_id BIGINT NOT NULL REFERENCES cafes(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'waiter',
  pin TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cafe_staff_cafe ON cafe_staff(cafe_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================
ALTER TABLE cafes ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE waiter_calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE cafe_staff ENABLE ROW LEVEL SECURITY;

-- Cafes
DROP POLICY IF EXISTS "Public read cafes" ON cafes;
CREATE POLICY "Public read cafes" ON cafes FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow public cafe creation" ON cafes;
CREATE POLICY "Allow public cafe creation" ON cafes FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow cafe updates" ON cafes;
CREATE POLICY "Allow cafe updates" ON cafes FOR UPDATE USING (true);
DROP POLICY IF EXISTS "Allow cafe deletion" ON cafes;
CREATE POLICY "Allow cafe deletion" ON cafes FOR DELETE USING (true);

-- Menu Items
DROP POLICY IF EXISTS "Public read menu items" ON menu_items;
CREATE POLICY "Public read menu items" ON menu_items FOR SELECT USING (true);
DROP POLICY IF EXISTS "Allow menu management insert" ON menu_items;
CREATE POLICY "Allow menu management insert" ON menu_items FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow menu management update" ON menu_items;
CREATE POLICY "Allow menu management update" ON menu_items FOR UPDATE USING (true);
DROP POLICY IF EXISTS "Allow menu management delete" ON menu_items;
CREATE POLICY "Allow menu management delete" ON menu_items FOR DELETE USING (true);

-- Orders
DROP POLICY IF EXISTS "Public read orders" ON orders;
CREATE POLICY "Public read orders" ON orders FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public order placement" ON orders;
CREATE POLICY "Public order placement" ON orders FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Allow order status updates" ON orders;
CREATE POLICY "Allow order status updates" ON orders FOR UPDATE USING (true);
DROP POLICY IF EXISTS "Allow order deletion" ON orders;
CREATE POLICY "Allow order deletion" ON orders FOR DELETE USING (true);

-- Waiter Calls
DROP POLICY IF EXISTS "Public read waiter_calls" ON waiter_calls;
CREATE POLICY "Public read waiter_calls" ON waiter_calls FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public insert waiter_calls" ON waiter_calls;
CREATE POLICY "Public insert waiter_calls" ON waiter_calls FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public update waiter_calls" ON waiter_calls;
CREATE POLICY "Public update waiter_calls" ON waiter_calls FOR UPDATE USING (true);

-- Cafe Staff
DROP POLICY IF EXISTS "Public read cafe_staff" ON cafe_staff;
CREATE POLICY "Public read cafe_staff" ON cafe_staff FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public insert cafe_staff" ON cafe_staff;
CREATE POLICY "Public insert cafe_staff" ON cafe_staff FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public delete cafe_staff" ON cafe_staff;
CREATE POLICY "Public delete cafe_staff" ON cafe_staff FOR DELETE USING (true);

-- ============================================================================
-- ENABLE REALTIME FOR LIVE ORDERS & WAITER CALLS
-- ============================================================================
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'orders'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE orders;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'waiter_calls'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE waiter_calls;
  END IF;
END $$;

-- ============================================================================
-- OPTIONAL STARTER DATA (SS CAFE & Restro + Sample Items)
-- ============================================================================
INSERT INTO cafes (
  name, description, location, phone, theme_color, table_count,
  admin_username, admin_password, activation_key, is_activated,
  font_family, logo_placement, qr_domain
)
VALUES (
  'SS CAFE & Restro',
  'Freshly brewed coffee & comfort bites',
  'Main Street',
  '+91 9876543210',
  '#00f2fe',
  10,
  'sscafe',
  'SSCAFE$1080',
  'ACT-SSCF-1080',
  TRUE,
  'Outfit',
  'left_header',
  'https://qr-menu-saas-dun.vercel.app'
)
ON CONFLICT (admin_username) DO NOTHING;

INSERT INTO menu_items (cafe_id, name, category, price, description, is_available, availability_status, is_veg)
SELECT id, 'Cappuccino', 'Beverages', 140, 'Rich espresso topped with velvety steamed milk foam', TRUE, 'available', TRUE
FROM cafes WHERE admin_username = 'sscafe'
AND NOT EXISTS (SELECT 1 FROM menu_items WHERE name = 'Cappuccino' AND cafe_id = cafes.id);

INSERT INTO menu_items (cafe_id, name, category, price, description, is_available, availability_status, is_veg)
SELECT id, 'Cold Coffee', 'Beverages', 160, 'Chilled creamy coffee blended with ice cream', TRUE, 'available', TRUE
FROM cafes WHERE admin_username = 'sscafe'
AND NOT EXISTS (SELECT 1 FROM menu_items WHERE name = 'Cold Coffee' AND cafe_id = cafes.id);

INSERT INTO menu_items (cafe_id, name, category, price, description, is_available, availability_status, is_veg)
SELECT id, 'Margherita Pizza', 'Mains', 280, 'Wood-fired crust with tomato sauce, mozzarella, and fresh basil', TRUE, 'available', TRUE
FROM cafes WHERE admin_username = 'sscafe'
AND NOT EXISTS (SELECT 1 FROM menu_items WHERE name = 'Margherita Pizza' AND cafe_id = cafes.id);

-- ============================================================================
-- EXPLICIT ROLE GRANTS (Required for new Supabase publishable keys)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO anon, authenticated;

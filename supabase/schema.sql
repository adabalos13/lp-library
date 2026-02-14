-- Base schema for LP-Library
-- Apply this in Supabase SQL editor

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS albums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  year INTEGER CHECK (year >= 1900 AND year <= 2100),
  genre VARCHAR(100),
  format VARCHAR(20) NOT NULL CHECK (format IN ('vinyl', 'cd')),
  condition VARCHAR(20) DEFAULT 'new' CHECK (condition IN ('new', 'used')),
  cover_image TEXT,
  barcode VARCHAR(50),
  discogs_id VARCHAR(50),
  location_shelf VARCHAR(100),
  location_room VARCHAR(100),
  tracklist JSONB DEFAULT '[]'::jsonb,
  notes TEXT,
  purchase_price DECIMAL(10,2),
  purchase_source VARCHAR(255),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  estimated_value DECIMAL(10,2),
  estimated_value_updated_at TIMESTAMPTZ,
  is_wishlist BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE,
  color VARCHAR(20) DEFAULT '#6366f1',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS album_tags (
  album_id UUID REFERENCES albums(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (album_id, tag_id)
);

CREATE TABLE IF NOT EXISTS archive_ratings (
  series_id VARCHAR(128) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  identity_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  stars TINYINT UNSIGNED NOT NULL,
  created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (series_id, identity_id),
  KEY archive_ratings_identity_idx (identity_id),
  CONSTRAINT archive_rating_stars CHECK (stars BETWEEN 1 AND 5),
  CONSTRAINT archive_rating_identity_fk FOREIGN KEY (identity_id)
    REFERENCES community_identities (id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

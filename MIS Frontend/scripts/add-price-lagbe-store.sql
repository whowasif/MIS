-- Price Lagbe Store API — additive only (safe on live MariaDB).
-- Run once against DB `mis`.
-- If this errors with "Duplicate column name 'mpn'", the column already exists — ignore.

ALTER TABLE `products`
  ADD COLUMN `mpn` VARCHAR(120) NULL AFTER `model`,
  ADD INDEX `idx_products_mpn` (`mpn`);

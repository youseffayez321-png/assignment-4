
CREATE USER store_manager;

GRANT SELECT,INSERT,UPDATE ON store.* TO 'store_manager'@'localhost';

REVOKE UPDATE ON store.* FROM 'store_manager'@'localhost';

GRANT DELETE ON store.* TO 'store_manager'@'localhost';


INSERT INTO users(name,email,password,role) VALUES
('Admin User','admin@example.com','123456','admin'),
('Test User','test@example.com','123456','user')
ON DUPLICATE KEY UPDATE email=VALUES(email);

INSERT INTO muscles(name) VALUES
('chest'),
('back'),
('legs'),
('shoulders'),
('arms'),
('abs')
ON DUPLICATE KEY UPDATE name=VALUES(name);

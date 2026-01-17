INSERT INTO logs (user_id, action, description, ip_address, user_agent)
VALUES
  (1, 'LOGIN', 'Admin kullanıcısı ilk kez giriş yaptı (seed kaydı).', '127.0.0.1', 'seed-script'),
  (1, 'PROGRAM_CREATED', 'Örnek bir antrenman programı oluşturuldu (seed kaydı).', '127.0.0.1', 'seed-script')
ON DUPLICATE KEY UPDATE description = VALUES(description);


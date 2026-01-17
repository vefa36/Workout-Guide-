# Workout Guide — Repositories ve Veritabanı Yapısı

## Genel Mimari
- `backend/server.js` Express uygulamasını başlatır, statik `frontend/` dosyalarını sunar ve API route’larını bağlar. Veritabanı migrasyon ve seed işlemleri server start sırasında çalıştırılır.
- `backend/src/config/db.js` MySQL bağlantı havuzunu (`mysql2/promise`) konfigüre eder. Ortam değişkenleri `.env` dosyasından okunur.
- `backend/src/utils/seedRunner.js` migrasyon ve seed SQL dosyalarını sıralı ve idempotent şekilde uygular; kullanıcı şifrelerini `bcrypt` ile hashler.
- Repository katmanı (`backend/src/repositories/*`) SQL sorgularını içerir; Controller’lar HTTP isteklerini yönetir ve Repository’leri kullanır.

## Veritabanı Bağlantısı
- Dosya: `backend/src/config/db.js`
- Bağlantı Havuzu:
  - `host`: `DB_HOST` (varsayılan `localhost`)
  - `user`: `DB_USER` (varsayılan `root`)
  - `password`: `DB_PASSWORD` (varsayılan boş)
  - `database`: `DB_NAME` (varsayılan `workout_db`)
  - `port`: `DB_PORT` (varsayılan `3306`)
  - `multipleStatements: true` SQL dosyalarının çoklu komut olarak çalışmasını kolaylaştırır.

## Migrasyon ve Seed
- Migrasyonlar: `veritabani/migrations/*.sql`
  - `001_create_tables.sql` temel tabloları oluşturur (`users`, `muscles`, `exercises`, `programs`, `program_exercises`, `favorites`).
  - `002_alter_schema.sql` profil alanları ve program/egzersiz ek sütunlarını ekler (`users.weight/height/...`, `programs.user_id/private/created_at`, `program_exercises.day/rest_seconds/tempo`).
- Seed: `veritabani/seed/*.sql`
  - `seed_muscles.sql` ana kas gruplarını ekler.
  - `seed_exercises.sql` 30+ örnek egzersizi tüm kas gruplarına dağıtır; `image_url` ve `video_url` içerir.
  - `seed_users.sql` örnek kullanıcıları ekler (admin/test); `seedRunner` sonrasında şifreler otomatik hashlenir.
- Komutlar:
  - `npm run db:migrate` → tüm migrasyonları uygular
  - `npm run db:seed` → tüm seed dosyalarını uygular
  - `npm start` → sunucuyu başlatır ve başlangıçta migrate/seed dener

## Repository Katmanı

### `exerciseRepository.js`
- Amaç: Egzersizleri listelemek ve detayını almak.
- Fonksiyonlar:
  - `list(muscleId)`: Kas grubuna göre veya tüm egzersizleri döndürür.
    - Sorgu: `SELECT id,name,description,muscle_id,difficulty,image_url,video_url FROM exercises ...`
  - `getById(id)`: Egzersiz detayını kas adı ve önerilerle döndürür.
    - LEFT JOIN `muscles` ile `muscle_name`
    - Alt sorgularla öneriler:
      - `rec_rest_seconds`: `program_exercises` içinden ortalama dinlenme süresi
      - `rec_tempo`: son kayıtlardan tempo değeri

### `programRepository.js`
- Amaç: Programları ve program egzersizlerini yönetmek.
- Fonksiyonlar:
  - `list(userId)`: Kullanıcıya ait veya tüm programları döndürür.
  - `create(userId, name, goal, level)`: Program oluşturur (`private=1`).
  - `addExercise(programId, exerciseId, day, sets, reps, restSeconds, tempo)`: Programa egzersiz ekler.
  - `listExercises(programId)`: Programdaki egzersizleri gün ve ekleme sırasına göre döndürür.

### `favoritesRepository.js`
- Amaç: Kullanıcı favori egzersizlerini yönetmek.
- Fonksiyonlar:
  - `add(userId, exerciseId)`: Favori ekler (`INSERT IGNORE` ile duplicate engeli).
  - `list(userId)`: Kullanıcının favorilerini egzersiz isim ve görselleriyle döndürür.

### `userRepository.js`
- Amaç: Kullanıcı kayıt ve sorguları.
- Fonksiyonlar:
  - `findByEmail(email)`: E-mail ile kullanıcı bulur (login/register akışı).
  - `create(name, email, password, role)`: Yeni kullanıcı oluşturur.
- Profil güncelleme sorgusu controller içinde (`UPDATE users SET weight=?,height=?,...`).

## Controller–Repository İlişkisi
- `controllers/exerciseController.js` → `exerciseRepository.list/getById`
- `controllers/programController.js` → `programRepository.list/create/addExercise/listExercises` ve kişisel program üretimi için `exerciseRepository.list`
- `controllers/favoritesController.js` → `favoritesRepository.add/list`
- `controllers/userController.js` → `userRepository.findById` ve doğrudan `UPDATE` ile profil alanları

## Tablolar ve İlişkiler
- `users`:
  - Profil: `weight`, `height`, `age`, `body_fat`, `goal` (`lose_weight|gain_weight|maintain`), `activity_level` (`sedentary|light|moderate|active`), `experience` (`beginner|intermediate|advanced`)
- `muscles`:
  - `name` benzersiz kas grubu adı
- `exercises`:
  - `muscle_id` → `muscles(id)` ilişkisi
  - Meta: `difficulty`, `image_url`, `video_url`
- `programs`:
  - `user_id` → `users(id)` (kişisel program)
  - `private` (boolean), `created_at`
- `program_exercises`:
  - `program_id` → `programs(id)`
  - `exercise_id` → `exercises(id)`
  - `day`, `sets`, `reps`, `rest_seconds`, `tempo`
- `favorites`:
  - `user_id` + `exercise_id` benzersiz kombinasyon

## Çalışma Zamanı Akışı
1. İstek Controller’a gelir (`routes/*`).
2. Controller validasyon ve iş kuralını uygular.
3. Repository ile veritabanına erişir.
4. Sonuç JSON olarak döner.

## Ortam Değişkenleri
- `.env` (örnek: `.env.example`)
  - `PORT=3000`
  - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`

## Sık Karşılaşılan Sorunlar
- “Unknown column” hatası: Migrasyonlar uygulanmamış olabilir. `npm run db:migrate` çalıştır.
- Seed sonrası şifreler düz metin: `seedRunner` otomatik hashler; tekrar `npm run db:seed` gerekebilir.
- YouTube embed engelleri: Frontend detay sayfası thumbnail ve “İzle” linkini kullanır; video yine açılır.

## Komutlar
- Geliştirme:
  - `npm start` → `backend/server.js`
  - `http://localhost:3000/` → frontend
- Veritabanı:
  - `npm run db:migrate` → migrasyonlar
  - `npm run db:seed` → seed verileri


CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(32) NOT NULL DEFAULT 'user',
  weight FLOAT NULL,
  height FLOAT NULL,
  age INT NULL,
  body_fat FLOAT NULL,
  goal ENUM('lose_weight','gain_weight','maintain') NULL,
  activity_level ENUM('sedentary','light','moderate','active') NULL,
  experience ENUM('beginner','intermediate','advanced') NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS muscles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS exercises (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  muscle_id INT NOT NULL,
  difficulty ENUM('beginner','intermediate','advanced') NOT NULL,
  image_url VARCHAR(1024) NOT NULL,
  video_url VARCHAR(1024),
  FOREIGN KEY (muscle_id) REFERENCES muscles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS programs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  name VARCHAR(255) NOT NULL,
  goal ENUM('strength','fat_loss','hypertrophy') NOT NULL,
  level ENUM('beginner','intermediate','advanced') NOT NULL,
  private TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS program_exercises (
  id INT AUTO_INCREMENT PRIMARY KEY,
  program_id INT NOT NULL,
  exercise_id INT NOT NULL,
  day INT NOT NULL DEFAULT 1,
  sets INT NOT NULL,
  reps INT NOT NULL,
  rest_seconds INT NULL,
  tempo VARCHAR(32) NULL,
  FOREIGN KEY (program_id) REFERENCES programs(id) ON DELETE CASCADE,
  FOREIGN KEY (exercise_id) REFERENCES exercises(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  exercise_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_user_exercise (user_id, exercise_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (exercise_id) REFERENCES exercises(id) ON DELETE CASCADE
);

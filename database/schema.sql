-- Create a new database
CREATE DATABASE IF NOT EXISTS todo_db;

-- Use the newly created database
USE todo_db;

-- Create the todos table
CREATE TABLE IF NOT EXISTS todos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task VARCHAR(255) NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Optional: Insert some sample data
INSERT INTO todos (task) VALUES ('Setup Node.js backend');
INSERT INTO todos (task, is_completed) VALUES ('Configure AWS RDS', TRUE);
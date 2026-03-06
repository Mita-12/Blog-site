CREATE DATABASE blogcms;

USE blogcms;

CREATE TABLE users(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(150) UNIQUE,
 password VARCHAR(255),
 role ENUM('admin','user') DEFAULT 'user',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 slug VARCHAR(150)
);

CREATE TABLE blogs(
 id INT AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(255),
 slug VARCHAR(255),
 meta_title VARCHAR(255),
 meta_keywords TEXT,
 meta_description TEXT,
 image VARCHAR(255),
 content LONGTEXT,
 category_id INT,
 author_id INT,
 views INT DEFAULT 0,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(category_id) REFERENCES categories(id),
 FOREIGN KEY(author_id) REFERENCES users(id)
);

CREATE TABLE comments(
 id INT AUTO_INCREMENT PRIMARY KEY,
 blog_id INT,
 user_name VARCHAR(100),
 comment TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(blog_id) REFERENCES blogs(id)
);
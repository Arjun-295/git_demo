-- database:
-- :memory:
CREATE TABLE users (
    id INT UNIQUE NOT NULL AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL
)
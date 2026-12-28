CREATE DATABASE instagram;

USE instagram;

CREATE TABLE users(
id INT,
age int,
name VARCHAR(30) NOT NULL,
email VARCHAR(50) UNIQUE,
followers int DEFAULT 0,
following int,
CONSTRAINT CHECK (age>=13),
PRIMARY KEY (id)
);

INSERT INTO users
(id,age,name,email)
VALUES
(10, 10, "random", "bob123@gmail.com" );

USE instagram;
INSERT INTO users
(id,age,name,email,followers,following)
VALUES
(1 ,14, "adam", "adam@yahoo.in",123,145),
(2, 15, "bob", "bob123@gmail.com", 200, 200),
(3, 16, "casey", "casey@gmail.com", 300, 306),
(4, 17, "donald", "donald@gmail.com", 200, 105);

INSERT INTO users
(id,age,name,email,followers,following)
VALUES
(5 ,14, "eve", "eve@yahoo.in",400,145),
(6, 16, "farah", "farah@gmail.com", 10000, 1000);

SELECT name,email FROM users
WHERE followers>=200;

SELECT *FROM users;
SELECT DISTINCT age,name FROM users;

SELECT name,age FROM users
WHERE age+1=18;

SELECT name,age,followers FROM users
WHERE age BETWEEN 15 AND 17;

SELECT age,email,followers FROM users
WHERE email IN ("donald@gmail.com","bob123@gmail.com","abcd@gmail.com");

SELECT name,age,email,followers FROM users
WHERE age NOT IN (14,16,17);

SELECT age,name,email FROM users
WHERE age>14 
LIMIT 3;

SELECT age,name,email FROM users 
LIMIT 3;

SELECT name,age FROM users
ORDER BY age ASC;

SELECT age,name,followers FROM users
ORDER BY followers DESC;

SELECT age,name,followers FROM users
ORDER BY followers;

SELECT count(following)
FROM users
WHERE age>15;

SELECT min(following)
FROM users;

SELECT sum(followers)
FROM users;

SELECT age,count(id)
FROM users
GROUP BY age;

SELECT name,max(followers)
FROM users
GROUP BY name;

SELECT age,max(followers)
FROM users
GROUP BY age;

SELECT age,max(followers)
FROM users
GROUP BY age
HAVING max(followers) > 200;

SELECT age,max(followers)
FROM users
GROUP BY age
HAVING max(followers) > 200
ORDER BY age DESC;

SET SQL_SAFE_UPDATES = 0;

UPDATE users
SET followers = 600
WHERE age > 16;

-- drop the existing constraint
ALTER TABLE posts
DROP FOREIGN KEY posts_ibfk_1;

-- add the new constraint with SET NULL
ALTER TABLE posts
ADD CONSTRAINT posts_ibfk_1
FOREIGN KEY (user_id) REFERENCES users(id)
ON DELETE SET NULL;

DELETE FROM users
WHERE age = 14;

ALTER TABLE users
ADD COLUMN city VARCHAR(20) DEFAULT "Delhi";

ALTER TABLE users
DROP COLUMN age;

ALTER TABLE users
RENAME TO instaUsers;

SELECT *FROM instaUsers;

ALTER TABLE instaUsers
RENAME TO users;

ALTER TABLE users
CHANGE COLUMN followers subscribers INT DEFAULT 0;

ALTER TABLE users
MODIFY subscribers INT DEFAULT 5;

INSERT INTO users
(id,name,email,following,city)
VALUES
(7,"raghav","r@gmail.com",10,"Mumbai");

DROP TABLE posts;
TRUNCATE TABLE users;
SELECT *FROM users;












CREATE TABLE posts(
id int,
content VARCHAR(50),
user_id INT,
FOREIGN KEY (user_id) REFERENCES users(id)
);

SELECT id,name,email,followers FROM users;



INSERT INTO posts
(id,content,user_id)
VALUES
(1, "Hello World", 3),
(2, "I am back!", 4),
(3, "Bye bye", 1);

SELECT id,content,user_id FROM posts;
SELECT *FROM posts;
SELECT id FROM posts;





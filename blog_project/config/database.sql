

CREATE DATABASE blog_db;


CREATE TABLE users(
    id serial PRIMARY KEY,
    first_name VARCHAR(200) NOT NULL,
    email VARCHAR(200) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    password VARCHAR(200) NOT NULL,
    phone_number VARCHAR(200) NOT NULL,
    address VARCHAR(200) NOT NULL
);



CREATE TABLE posts(
    id serial PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    slug VARCHAR(200) NOT NULL,
    user_id INTEGER REFERENCES users(id)
);


CREATE TABLE comments(
    id serial PRIMARY KEY,
    content VARCHAR(200) NOT NULL,
    post_id INTEGER REFERENCES posts(id),
    user_id INTEGER REFERENCES users(id),
    create_at TIMESTAMP NOT NULL DEFAULT now()
);

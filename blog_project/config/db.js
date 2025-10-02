
import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
    user: "postgres",
    host: "localhost",
    database: "blog_db",
    password: "root",
    port: 5432
});

client.connect();

export default client;

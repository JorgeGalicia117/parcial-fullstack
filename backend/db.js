const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'parcial_fullstack',
  password: 'Laforla22',
  port: 5432,
});

module.exports = pool;
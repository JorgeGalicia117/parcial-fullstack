const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

app.use(cors());
app.use(express.json());


const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'parcial_fullstack',
  password: 'Laforla22',
  port: 5432
});

pool.connect()
  .then(() => console.log('Conectado a PostgreSQL 🔥'))
  .catch(err => console.log('Error PostgreSQL:', err.message));

// 🔐 LOGIN
app.post('/login', async (req, res) => {
  const { correo, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE correo = $1 AND password = $2',
      [correo, password]
    );

    if (result.rows.length > 0) {
      res.json({ acceso: true });
    } else {
      res.json({ acceso: false });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ acceso: false });
  }
});


app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000 🚀');
});
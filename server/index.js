import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { requireAuth } from './auth.js';
import express from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Заполните все поля' });
  }

  const [exists] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
  if (exists.length) {
    return res.status(409).json({ error: 'Такой пользователь уже есть' });
  }

  const hash = await bcrypt.hash(password, 10);
  await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash]);
  res.status(201).json({ ok: true });
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
  const user = rows[0];

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Неверный логин или пароль' });
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, username: user.username });
});

app.delete('/api/me', requireAuth, async (req, res) => {
  await db.query('DELETE FROM users WHERE id = ?', [req.userId]);
  res.json({ ok: true });
});

app.listen(3000, () => console.log('Сервер: http://localhost:3000'));

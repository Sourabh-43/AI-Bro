const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:4200'
}));

const PORT = 5000;
const SECRET = "supersecretkey";

// Dummy user storage (temporary)
let users = [];

// REGISTER
app.post('/api/auth/signup', (req, res) => {
  const { fullName, email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  users.push({ fullName, email, password });

  res.json({ message: "User registered successfully" });
});

// LOGIN
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: '1h' });

  res.json({
    token,
    email: user.email
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
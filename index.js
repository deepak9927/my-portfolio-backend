const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const users = [];
const questions = [
  { id: 1, question: "What is 1+1?", options: ["1", "2", "3"], answer: "2" },
  { id: 2, question: "What is 2+2?", options: ["2", "3", "4"], answer: "4" },
];
const leaderboard = [];

app.post('/api/signup', (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const newUser = { id: users.length + 1, username, password };
  users.push(newUser);
  res.status(201).json({ message: 'User registered successfully', user: { id: newUser.id, username: newUser.username } });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  // In a real app, you'd generate a JWT token here
  const token = `fake-jwt-for-${user.username}`;
  res.status(200).json({ message: 'Login successful', token, user: { id: user.id, username: user.username } });
});

app.get('/api/questions', (req, res) => {
  res.status(200).json(questions.map(({ answer, ...rest }) => rest)); // Don't send answers to frontend
});

app.post('/api/submit-quiz', (req, res) => {
  const { userId, score } = req.body;
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  leaderboard.push({ userId, username: user.username, score, timestamp: new Date() });
  leaderboard.sort((a, b) => b.score - a.score); // Sort by score descending
  res.status(200).json({ message: 'Quiz submitted successfully' });
});

app.get('/api/leaderboard', (req, res) => {
  res.status(200).json(leaderboard);
});

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
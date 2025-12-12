const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();

app.use(express.json());
app.use(express.static('.'));

const db = new sqlite3.Database('weblearn.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY,
        username TEXT UNIQUE,
        points INTEGER DEFAULT 0,
        completed TEXT DEFAULT '[]',
        quiz_passed TEXT DEFAULT '{}'
    )`);
});

app.post('/api/save', (req, res) => {
    const {username, points, completed, quiz_passed} = req.body;
    db.run("INSERT OR REPLACE INTO users (username, points, completed, quiz_passed) VALUES (?, ?, ?, ?)", 
           [username, points, JSON.stringify(completed), JSON.stringify(quiz_passed)], 
           () => res.json({success: true}));
});

app.get('/api/load/:username', (req, res) => {
    db.get("SELECT * FROM users WHERE username = ?", [req.params.username], (err, row) => {
        if (row) {
            res.json({
                points: row.points, 
                completed: JSON.parse(row.completed),
                quiz_passed: JSON.parse(row.quiz_passed)
            });
        } else {
            res.json({points: 0, completed: [], quiz_passed: {}});
        }
    });
});

app.get('/api/users', (req, res) => {
    db.all("SELECT * FROM users", (err, rows) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
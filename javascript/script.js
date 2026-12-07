<script>
    const backToTopButton = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            backToTopButton.style.display = 'block'; 
        } else {
            backToTopButton.style.display = 'none'; 
        }
    });
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' 
        });
    });
</script>
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

// Set up MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'course_website'
});

// Verify JWT middleware to secure routes
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).send('Token is required');
  }

  jwt.verify(token, 'secret_key', (err, decoded) => {
    if (err) {
      return res.status(403).send('Invalid or expired token');
    }
    req.user = decoded;
    next();
  });
};

// Login route (user authentication)
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      return res.status(500).send('Database error');
    }

    if (results.length === 0) {
      return res.status(401).send('Invalid email or password');
    }

    const user = results[0];

    // Compare the password
    bcrypt.compare(password, user.password, (err, match) => {
      if (err || !match) {
        return res.status(401).send('Invalid email or password');
      }

      // Create a JWT token
      const token = jwt.sign({ id: user.id, role: user.role }, 'secret_key', { expiresIn: '1h' });
      res.json({ token });
    });
  });
});

// Register route (user registration)
app.post('/register', (req, res) => {
  const { first_name, last_name, email, password, role } = req.body;

  // Encrypt the password
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      return res.status(500).send('Error hashing password');
    }

    // Insert the user into the database
    db.query('INSERT INTO users (first_name, last_name, email, password, role) VALUES (?, ?, ?, ?, ?)', 
    [first_name, last_name, email, hashedPassword, role], (err, results) => {
      if (err) {
        return res.status(500).send('Database error');
      }
      res.status(201).send('User registered');
    });
  });
});

// Secure route to add announcements (only accessible to Tutors)
app.post('/announcements', verifyToken, (req, res) => {
  if (req.user.role !== 'Tutor') {
    return res.status(403).send('Access denied');
  }

  const { date, subject, content } = req.body;

  db.query('INSERT INTO announcements (date, subject, content) VALUES (?, ?, ?)', 
  [date, subject, content], (err, results) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    res.status(201).send('Announcement added');
  });
});

// More routes for documents, assignments, and user management would go here...

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});


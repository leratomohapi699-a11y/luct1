const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');
const dbPath = path.join(__dirname, 'faculty.db');

module.exports = async function init() {
  const db = new sqlite3.Database(dbPath);
  db.serialize(async () => {
    db.run(`CREATE TABLE IF NOT EXISTS totals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      faculty_name TEXT,
      total_registered INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      faculty_name TEXT,
      class_name TEXT,
      week_of_reporting TEXT,
      date_of_lecture TEXT,
      course_name TEXT,
      course_code TEXT,
      lecturer_name TEXT,
      actual_present INTEGER,
      total_registered INTEGER,
      venue TEXT,
      scheduled_time TEXT,
      topic TEXT,
      learning_outcomes TEXT,
      recommendations TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      code TEXT,
      faculty TEXT,
      assigned_to INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      course_id INTEGER,
      total_registered INTEGER DEFAULT 0
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS ratings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      resource_type TEXT,
      resource_id INTEGER,
      rating INTEGER,
      comment TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insert sample total if not exists
    db.get("SELECT COUNT(*) as c FROM totals", (err, row) => {
      if(row && row.c === 0) {
        db.run("INSERT INTO totals (faculty_name, total_registered) VALUES (?, ?)", ['Faculty of ICT', 120]);
      }
    });

    // Seed demo users if not exists
    db.get("SELECT COUNT(*) as c FROM users", async (err, row) => {
      if(row && row.c === 0) {
        const users = [
          { name: 'Student Demo', email: 'student@luct.test', role: 'student', pwd: 'student123' },
          { name: 'Lecturer Demo', email: 'lecturer@luct.test', role: 'lecturer', pwd: 'lecturer123' },
          { name: 'PRL Demo', email: 'prl@luct.test', role: 'prl', pwd: 'prl123' },
          { name: 'PL Demo', email: 'pl@luct.test', role: 'pl', pwd: 'pl123' }
        ];
        for(const u of users){
          const hash = await bcrypt.hash(u.pwd, 10);
          db.run("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [u.name, u.email, hash, u.role]);
        }
        console.log('Seeded demo users');
      }
    });

    // Seed demo courses and classes if not exists
    db.get("SELECT COUNT(*) as c FROM courses", (err, row) => {
      if(row && row.c === 0) {
        db.run("INSERT INTO courses (name, code, faculty, assigned_to) VALUES (?, ?, ?, ?)", ['Intro to Programming', 'CS101', 'Faculty of ICT', 2]);
        db.run("INSERT INTO courses (name, code, faculty, assigned_to) VALUES (?, ?, ?, ?)", ['Database Systems', 'DB102', 'Faculty of ICT', 2]);
      }
    });
    db.get("SELECT COUNT(*) as c FROM classes", (err, row) => {
      if(row && row.c === 0) {
        db.run("INSERT INTO classes (name, course_id, total_registered) VALUES (?, ?, ?)", ['CS101 - A', 1, 30]);
        db.run("INSERT INTO classes (name, course_id, total_registered) VALUES (?, ?, ?)", ['DB102 - B', 2, 25]);
      }
    });

  });
  db.close();
};
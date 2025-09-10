const db = require('../config/database');

const createUser = (email, password, isAdmin = false, callback) => {
  db.run(
    `INSERT INTO users (email, password, isAdmin) VALUES (?, ?, ?)`,
    [email, password, isAdmin],
    function (err) {
      callback(err, this.lastID);
    }
  );
};

const getUserByEmail = (email, callback) => {
  db.get(`SELECT * FROM users WHERE email = ?`, [email], callback);
};

module.exports = { createUser, getUserByEmail };

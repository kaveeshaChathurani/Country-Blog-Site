const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userDao = require('../dao/userDao');

const registerUser = (email, password, callback) => {
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return callback(err);
    userDao.createUser(email, hash, false, callback);
  });
};

const loginUser = (email, password, callback) => {
  userDao.getUserByEmail(email, (err, user) => {
    if (err || !user) return callback(new Error("User not found"));

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err || !isMatch) return callback(new Error("Invalid password"));

      const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      callback(null, { token });
    });
  });
};

module.exports = { registerUser, loginUser };

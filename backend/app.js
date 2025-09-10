// require('dotenv').config();
// const express = require('express');
// const router = express.Router();
// const bodyParser = require('body-parser');

// const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes');

// const app = express();
// app.use(bodyParser.json());

// app.use('/auth', authRoutes);
// app.use('/users', userRoutes);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// router.get("/", (req, res) => {
//   res.send("User route working");
// });

// module.exports = router;

// const express = require("express");
// const dotenv = require("dotenv");
// const userRoutes = require("./routes/userRoutes");

// dotenv.config();
// const app = express();

// app.use(express.json());

// // ✅ make sure `userRoutes.js` exports router
// app.use("/api/users", userRoutes);

// app.listen(5000, () => console.log("Server running on port 5000"));

// app.js
const db = require('./config/database');

// Just a test query
db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, rows) => {
  if (err) {
    console.error(err.message);
  }
  console.log("Tables in DB:", rows);
});

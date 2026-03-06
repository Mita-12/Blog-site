const db = require("../config/db");
const bcrypt = require("bcryptjs");
const validator = require("validator");

// SIGNUP
exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  // validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if (!validator.isLength(password, { min: 6 })) {
    return res
      .status(400)
      .json({ message: "Password must be at least 6 characters" });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(name,email,password) VALUES(?,?,?)",
      [name, email, hash],
      (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "User registered successfully" });
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  if (!validator.isEmail(email))
    return res.status(400).json({ message: "Invalid email format" });

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(404).json({ message: "User not found" });

      const valid = await bcrypt.compare(password, result[0].password);

      if (!valid)
        return res.status(401).json({ message: "Wrong password" });

      res.json({
        message: "Login success",
        user: {
          id: result[0].id,
          name: result[0].name,
          email: result[0].email,
        },
      });
    }
  );
};
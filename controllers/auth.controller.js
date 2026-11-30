const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const Role = require("../models/Role")

async function signUp(req, res) {
  try {
    const { email, fullName, password } = req.body;

    // Validation
    if (!email || !fullName || !password) return res.status(400).json({message: "Email, full name and password are required.",});
    if (password.length < 6) return res.status(400).json({message: "Password must be more than 6 characters",});

    const userRole = await Role.findOne({name: 'user'})
    if(!userRole){
      return res.status(500).json({message: "Default role not found."})
    }

    const user = await User.create({
      email,
      fullName,
      hashedPassword: await bcrypt.hash(password, 12),
      role: userRole._id
    });

    const { _id, createdAt, updatedAt } = user;

    res
      .status(201)
      .json({ email: user.email, _id, createdAt, updatedAt });
  } catch (err) {
    console.log(err);
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function signIn(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({message: "Email and password are required.",});

    const user = await User.findOne({ email:email.toLowerCase().trim() }).populate('role');
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.hashedPassword,
    );
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    // Construct the payload
    const payload = { email: user.email, _id: user._id, role:user.role.name };


    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });
    return res.status(200).json({
      accessToken,
      user: {
        _id: user._id,
        email: user.email,
        role: user.role.name
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function verifyUser(req, res) {
  try {
    const user = await User.findById(req.user._id).populate('role');

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    return res.status(200).json({
        _id: user._id,
        email: user.email,
        role: user.role.name
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

module.exports = {
  signUp,
  signIn,
  verifyUser,
};

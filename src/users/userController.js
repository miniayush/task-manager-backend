const User = require("./userModel");
const jwt = require("jsonwebtoken");
const { successResponse, errorResponse } = require("../utils/apiResponse");

// Generate JWT
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET
    // , {expiresIn: "1d"},   rotational
  );
};

// Register User
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json(errorResponse("User already exists", 400));
    }

    const user = await User.create({ name, email, password });

    res.status(201).json(
      successResponse(
        {
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id),
        },
        "User registered successfully",
        201
      )
    );
  } catch (err) {
    res
      .status(500)
      .json(errorResponse("Registration failed", 500, err.message));
  }
};

// Login User
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json(errorResponse("Invalid credentials", 401));
    }

    res.json(
      successResponse(
        {
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id),
        },
        "Login successful"
      )
    );
  } catch (err) {
    res.status(500).json(errorResponse("Login failed", 500, err.message));
  }
};

const User = require("../models/UserSchema");
exports.UserSignup = async (req, res) => {
  try {
    const { name, email, password } = req?.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required." });
    }
    const existingUser = User.findOne({ email });
    if (existingUser) {
      res.status(500).json({ message: "Email already exist. Please login" });
      return;
    }

    const hashedPassword = bcrypt.hash(password, 12);
    const user = await new User.create({
      name: name,
      email: email,
      password: hashedPassword,
    });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30m",
    });

    res.status(201).json({
      message: "User created successfully",
      status: 201,
      user: { _id: user._id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.UserLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      res.status(400).json({ message: "All fields required" });
      return;
    }
    const user = User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "No user found with this email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json("Wrong password");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30m",
    });
  } catch (err) {
    res.status(500).json({ message: "Something went wrong!" });
  }
};

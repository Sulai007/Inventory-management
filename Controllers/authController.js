const User = require("../Models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

//Handle errors
const handleErrors = (err) => {
  console.log(err.message, err.code);
  let errors = { name: "", email: "", password: "" };

  //Incorrect password
  if (err.message === "Incorect Password") {
    errors.password = "password is not registered";
  }

  //Incorrect Email
  if (err.message === "Incorrect email") {
    errors.email = "Email is not registered";
  }
  //duplicate error code

  if (err.code === 11000) {
    errors.email = "email is registered already";
    return errors;
  }
  if (err.message.includes("User validation failed")) {
    //Error validation
    Object.values(err.errors).forEach(({ properties }) => {
      errors[properties.path] = properties.message;
    });
  }

  return errors;
};

//create token
const maxAge = 3 * 24 * 60 * 60;
const createToken = (id, role) => {
  return jwt.sign({ id, role }, secret, {
    expiresIn: maxAge,
  });
};

const signup_get = (req, res) => {
  res.send("signup get");
};

const signup_post = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    const user = await User.create({ name, email, password: hashed, role });
    const token = createToken(user._id, user.role);
    res.cookie("jwt", token, { httpOnly: true, maxAge: maxAge * 1000 });
    res.status(200).json({ user: user._id });
  } catch (error) {
    const errors = handleErrors(error);
    res.status(400).json({ errors });
  }
};

const login_get = (req, res) => {
  res.send("login get");
};

const login_post = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.login(email, password);
    const token = createToken(user._id, user.role);
    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: maxAge * 1000,
    });
    res.status(200).json({ user: user._id });
  } catch (err) {
    const errors = handleErrors(err);
    res.status(400).json({ errors });
  }
};

const logout_get = async (req, res) => {
  res.cookie("jwt", "", {
    maxAge: 1,
  });

  res.status(200).json({
    message: "log-out successful",
  });
};

const resetPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      const newPassword = await bcrypt.hash(password, 10);

      const updatedUser = await User.findOneAndUpdate(
        { email },
        {
          password: newPassword,
        },
        { returnDocument: true },
      );
      res.status(200).json({ message: "password reset successful" });
    } else {
      res.status(400).json({ messsage: "email not registered" });
    }
  } catch (err) {
    res.status(400).json({ message: "unsuccessful password reset" });
  }
};

module.exports = {
  signup_get,
  signup_post,
  login_get,
  login_post,
  logout_get,
  resetPassword,
};

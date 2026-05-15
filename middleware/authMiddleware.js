const jwt = require("jsonwebtoken");
const cookie = require("cookie-parser");
const secret = process.env.JWT_SECRET;
const requireAuth = (req, res, next) => {
  const token = req.cookies.jwt;
  //check ntoken
  if (token) {
    jwt.verify(token, secret, (err, decoded) => {
      if (err) {
        res.redirect("/login");
      } else {
        next();
      }
    });
  } else {
    res.status(401).json({ message: "you are not authenticated" });
  }
};

module.exports = { requireAuth };

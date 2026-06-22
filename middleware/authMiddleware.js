const jwt = require("jsonwebtoken");
const cookie = require("cookie-parser");
const secret = process.env.JWT_SECRET;
const requireAuth = (req, res, next) => {
  const token = req.cookies.jwt;
  //check token
  if (token) {
    jwt.verify(token, secret, (err, decoded) => {
      if (err) {
        res.redirect("/login");
      } else {
        req.user = decoded;
        console.log(decoded);
        next();
      }
    });
  } else {
    res.status(401).json({ message: "you are not authenticated" });
  }
};

const authZ = (...roles) => {
  return (req, res, next) => {
    console.log("authZ received", req.user);
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({
          message: `You are not authorized to do this only ${roles} can`,
        });
    }
    next();
  };
};

module.exports = { requireAuth, authZ };

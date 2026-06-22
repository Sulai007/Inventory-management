const express = require("express");
const router = express();
const {
  signup_get,
  signup_post,
  login_get,
  login_post,
  logout_get,
  resetPassword,
} = require("../Controllers/authController");

router.get("/signup", signup_get);
router.post("/signup", signup_post);
router.get("/login", login_get);
router.post("/login", login_post);
router.get("/logout", logout_get);
router.post("/resetpassword", resetPassword);

module.exports = router;

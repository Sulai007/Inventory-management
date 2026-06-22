const mongoose = require("mongoose");
const { isEmail } = require("validator");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "User name is required"],
    },
    email: {
      type: String,
      required: [true, "User email is required"],
      unique: true,
      lowercase: true,
      validate: [isEmail, "Please provide a valid email"],
    },
    password: {
      type: String,
      required: [true, "User password is required"],
      minlength: [6, "minimum password length is 6 characters"],
    },
    role: {
      type: String,
      required: [true, "please specify a role"],
    },
  },
  { timestamps: true },
);

//mogoose hook => fires after a mongoose operation
//after a new user saved

// userSchema.post("save", function (doc, next) {
//   console.log("user created and saved", doc);
//   next();
// });

//Fire before save
// userSchema.pre("save", async function (next) {
//   // const salt = await bcrypt.genSalt();
//   this.password = await bcrypt.hash(this.password, 10);
// next();
//});

//Static method to login
userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email });
  if (user) {
    const auth = await bcrypt.compare(password, user.password);

    if (auth) {
      return user;
    }
    throw Error("Incorect Password");
  }
  throw Error("Incorrect email");
};

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;

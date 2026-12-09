const crypto = require("crypto");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      required: true,
      enum: ["admin", "client"],
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  {
    timestamps: true,
    toJSON: {
      // Never send credential material in API responses
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.resetPasswordToken;
        delete ret.resetPasswordExpires;
        return ret;
      },
    },
  }
);

userSchema.index({ createdAt: -1 });

// One message for unknown email and wrong password, so responses don't reveal which accounts exist
const INVALID_CREDENTIALS = "Invalid login credentials";

// Compared against when no user matches, so unknown emails take as long as wrong passwords
const DUMMY_PASSWORD_HASH = bcrypt.hashSync("timing-equalizer", 10);

const RESET_TOKEN_BYTES = 32;

// Reset tokens are stored hashed: a database leak must not yield working reset links
const hashResetToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

userSchema.statics.signup = async function (email, password, role) {
  if (!email || !password) {
    throw Error("Email or Password is missing");
  }
  if (!validator.isEmail(email)) {
    throw Error("This is not a valid email");
  }
  if (!validator.isStrongPassword(password)) {
    throw Error("This password is not strong enough");
  }

  const exists = await this.findOne({ email });

  if (exists) {
    throw Error("Email exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  const user = await this.create({ email, password: hash, role });

  return user;
};

// Request bodies can carry objects (e.g. {"$ne": null}); credentials must be plain strings
const isNonEmptyString = (value) =>
  typeof value === "string" && value.length > 0;

userSchema.statics.login = async function (email, password) {
  if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
    throw Error("Email or Password is missing");
  }

  const user = await this.findOne({ email });

  const match = await bcrypt.compare(
    password,
    user?.password || DUMMY_PASSWORD_HASH
  );
  if (!user || !match) {
    throw Error(INVALID_CREDENTIALS);
  }
  return user;
};

userSchema.statics.resetPassword = async function (
  email,
  oldPassword,
  newPassword,
  token = null
) {
  let user;

  if (token) {
    user = await this.findOne({
      resetPasswordToken: hashResetToken(token),
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user) {
      throw Error("Invalid or expired password reset token");
    }
  } else {
    if (
      !isNonEmptyString(email) ||
      !isNonEmptyString(oldPassword) ||
      !isNonEmptyString(newPassword)
    ) {
      throw Error("All fields are required");
    }
    user = await this.findOne({ email });
    const oldMatch = await bcrypt.compare(
      oldPassword,
      user?.password || DUMMY_PASSWORD_HASH
    );
    if (!user || !oldMatch) {
      throw Error(INVALID_CREDENTIALS);
    }
  }

  if (!validator.isStrongPassword(newPassword)) {
    throw Error("New password is not strong enough");
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(newPassword, salt);

  user.password = hash;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  return user;
};

userSchema.statics.forgotPassword = async function (email) {
  if (!isNonEmptyString(email)) {
    throw Error("Email is required");
  }

  const user = await this.findOne({ email });

  if (!user) {
    return null;
  }

  const token = crypto.randomBytes(RESET_TOKEN_BYTES).toString("hex");

  user.resetPasswordToken = hashResetToken(token);
  user.resetPasswordExpires = Date.now() + 86400000; // 24 hour
  await user.save();

  return token;
};

userSchema.statics.signupClient = async function (email, clientId) {
  if (!email) {
    throw Error("Email is missing");
  }
  if (!validator.isEmail(email)) {
    throw Error("This is not a valid email");
  }

  const exists = await this.findOne({ email });

  if (exists) {
    throw Error("Email exists");
  }

  const user = await this.create({ _id: clientId, email, role: "client" });

  return user;
};

module.exports = mongoose.model("User", userSchema);

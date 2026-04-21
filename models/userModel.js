import { Schema, model } from "mongoose";
import { createHmac, randomBytes } from "crypto";
import { generateToken } from "../services/authService.js";

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      require: true,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    profilePicUrl: {
      type: String,
      default: "/images/defaultProfile.png",
    },
  },
  { timestamps: true },
);

userSchema.pre("save", function () {
  const user = this;

  if (!user.isModified("password")) return;
  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedPassword;
});

userSchema.static(
  "matchPasswordAndGenerateToken",
  async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) throw new Error("No user exist");

    const salt = user.salt;
    const hashedPassword = user.password;

    const userProvidedPassHash = createHmac("sha256", salt)
      .update(password)
      .digest("hex");

    if (hashedPassword !== userProvidedPassHash)
      throw new Error("Incorrect password");

    const token = generateToken(user);

    return token;
  },
);

const User = model("user", userSchema);

export default User;

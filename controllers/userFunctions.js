import User from "../models/userModel.js";

async function handlePostSignIn(req, res) {
  const { email, password } = req.body;
  try {
    const token = await User.matchPasswordAndGenerateToken(email, password);

    if (!token) return false;

    return res.cookie("uid", token).redirect("/");
  } catch (error) {
    return res.render("signin", { error: `Incorrect password` });
  }
}

async function handlePostSignUp(req, res) {
  const { fullName, email, password } = req.body;

  await User.create({
    fullName,
    email,
    password,
  });
  res.redirect("/");
}

function handleLogout(req, res) {
  res.clearCookie("uid").redirect("/");
}

export { handlePostSignIn, handlePostSignUp, handleLogout };

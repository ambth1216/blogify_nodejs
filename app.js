import express from "express";
import path from "path";
import dotenv from "dotenv"
import userRoute from "./routes/userRoute.js";
import blogRoute from "./routes/blogRoute.js";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import checkForAuthCookie from "./middleware/authMiddleware.js";
import Blog from "./models/blogModel.js";

const app = express();
dotenv.config()
const PORT = process.env.PORT;



app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthCookie("uid"));
app.use(express.static(path.resolve("./public")))

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({})
  res.render("homepage", {
    user: req.user,
    blogs: allBlogs
  });
});
app.use("/user", userRoute);
app.use("/blog", blogRoute);

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log(`MongoDB connected successfully: ${27017}`))
  .catch((error) => console.log("MongoDB error: ", error));
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);

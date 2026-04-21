import { Router } from "express";
import upload from "../services/coverImageUpload.js";
import handleAddBlog from "../controllers/blogFunction.js";
import Blog from "../models/blogModel.js"
import Comment from "../models/commentModel.js";

const blogRoute = Router();

blogRoute.get("/add-blog", (req, res) => {
  res.render("addBlog",{
    user:req.user
  });
});

blogRoute.get('/:id', async (req,res) => {
  const blogId = req.params.id
  const blog = await Blog.findById(blogId).populate("createdBy")
  const comments = await Comment.find({}).populate("createdBy")
  res.render("blogPage",{
    user:req.user,
    blog,
    comments
  })
})

blogRoute.post("/comment/:blogId", async (req,res)=> {
  const comment = req.body
  await Comment.create({
    content:comment.content,
    blogId:req.params.blogId,
    createdBy:req.user._id
  })
  return res.redirect(`/blog/${req.params.blogId}`)
})

blogRoute.post("/add-blog", upload.single("coverUrl"), handleAddBlog);

export default blogRoute;

import Blog from "../models/blogModel.js";

async function handleAddBlog(req,res){
    const {title, body} = req.body
    await Blog.create({
        title,
        body,
        coverUrl:`/uploads/${req.file.filename}`,
        createdBy:req.user._id
    })

    res.redirect("/")

}

export default handleAddBlog

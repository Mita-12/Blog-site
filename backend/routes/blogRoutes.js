const express = require("express");
const router = express.Router();

const blogController = require("../controllers/blogController");

router.post("/create", blogController.createBlog);

router.get("/", blogController.getBlogs);

router.get("/:slug", blogController.getSingleBlog);

router.put("/update/:id", blogController.updateBlog);

router.delete("/delete/:id", blogController.deleteBlog);

module.exports = router;
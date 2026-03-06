const db = require("../config/db");
const slugify = require("slugify");


// CREATE BLOG
exports.createBlog = (req, res) => {

  const {
    title,
    meta_title,
    meta_keywords,
    meta_description,
    content,
    category_id
  } = req.body;

  const slug = slugify(title, { lower: true });

  const image = req.file ? req.file.filename : null;

  db.query(
    `INSERT INTO blogs
    (title,slug,meta_title,meta_keywords,meta_description,image,content,category_id)
    VALUES(?,?,?,?,?,?,?,?)`,
    [
      title,
      slug,
      meta_title,
      meta_keywords,
      meta_description,
      image,
      content,
      category_id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Blog created" });
    }
  );
};



// GET ALL BLOGS
exports.getBlogs = (req, res) => {

  db.query(
    `SELECT blogs.*, categories.name as category
     FROM blogs
     LEFT JOIN categories
     ON blogs.category_id = categories.id
     ORDER BY blogs.id DESC`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};



// GET SINGLE BLOG
exports.getSingleBlog = (req, res) => {

  const slug = req.params.slug;

  db.query(
    `SELECT * FROM blogs WHERE slug=?`,
    [slug],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.status(404).json({ message: "Blog not found" });

      res.json(result[0]);
    }
  );
};



// UPDATE BLOG
exports.updateBlog = (req, res) => {

  const id = req.params.id;

  const {
    title,
    meta_title,
    meta_keywords,
    meta_description,
    content,
    category_id
  } = req.body;

  const slug = slugify(title, { lower: true });

  db.query(
    `UPDATE blogs SET
      title=?,
      slug=?,
      meta_title=?,
      meta_keywords=?,
      meta_description=?,
      content=?,
      category_id=?
     WHERE id=?`,
    [
      title,
      slug,
      meta_title,
      meta_keywords,
      meta_description,
      content,
      category_id,
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Blog updated" });
    }
  );
};



// DELETE BLOG
exports.deleteBlog = (req, res) => {

  const id = req.params.id;

  db.query(
    `DELETE FROM blogs WHERE id=?`,
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Blog deleted" });
    }
  );
};
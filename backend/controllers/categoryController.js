const db = require("../config/db");
const slugify = require("slugify");


// CREATE CATEGORY
exports.createCategory = (req, res) => {

  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Category name is required" });
  }

  const slug = slugify(name, { lower: true });

  db.query(
    "INSERT INTO categories (name, slug) VALUES (?, ?)",
    [name, slug],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Category created successfully"
      });
    }
  );
};



// GET ALL CATEGORIES
exports.getCategories = (req, res) => {

  db.query(
    "SELECT * FROM categories ORDER BY id DESC",
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
};



// GET SINGLE CATEGORY
exports.getSingleCategory = (req, res) => {

  const id = req.params.id;

  db.query(
    "SELECT * FROM categories WHERE id=?",
    [id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.length === 0)
        return res.json({ message: "Category not found" });

      res.json(result[0]);
    }
  );
};



// UPDATE CATEGORY
exports.updateCategory = (req, res) => {

  const id = req.params.id;
  const { name } = req.body;

  const slug = slugify(name, { lower: true });

  db.query(
    "UPDATE categories SET name=?, slug=? WHERE id=?",
    [name, slug, id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json({ message: "Category updated successfully" });
    }
  );
};



// DELETE CATEGORY
exports.deleteCategory = (req, res) => {

  const id = req.params.id;

  db.query(
    "DELETE FROM categories WHERE id=?",
    [id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json({ message: "Category deleted successfully" });
    }
  );
};
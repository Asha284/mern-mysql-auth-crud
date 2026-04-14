const db = require("../config/db");

// GET ALL ITEMS
exports.getItems = async (req, res) => {
  try {
    const [items] = await db.query(
      "SELECT * FROM items WHERE user_id=?",
      [req.user.id]
    );
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET SINGLE ITEM (IMPORTANT - MISSING BEFORE)
exports.getItemById = async (req, res) => {
  try {
    const [item] = await db.query(
      "SELECT * FROM items WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );

    if (item.length === 0) {
      return res.status(404).json({ msg: "Item not found" });
    }

    res.json(item[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE ITEM
exports.createItem = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    await db.query(
      "INSERT INTO items (user_id,title,description,status) VALUES (?,?,?,?)",
      [req.user.id, title, description, status]
    );

    res.json({ message: "Item added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE ITEM
exports.updateItem = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    await db.query(
      "UPDATE items SET title=?,description=?,status=? WHERE id=? AND user_id=?",
      [title, description, status, req.params.id, req.user.id]
    );

    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE ITEM
exports.deleteItem = async (req, res) => {
  try {
    await db.query(
      "DELETE FROM items WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET STATS
exports.getStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [[total]] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id=?",
      [userId]
    );

    const [[active]] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id=? AND status='active'",
      [userId]
    );

    const [[pending]] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id=? AND status='pending'",
      [userId]
    );

    const [[completed]] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id=? AND status='completed'",
      [userId]
    );

    res.json({
      total: total.count,
      active: active.count,
      pending: pending.count,
      completed: completed.count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
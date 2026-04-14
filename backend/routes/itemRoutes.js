const router = require("express").Router();
const auth = require("../middleware/auth");

const {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getStats
} = require("../controllers/itemController");

// ==========================
// IMPORTANT: ROUTE ORDER
// ==========================

// 1. FIXED ROUTES FIRST
router.get("/stats", auth, getStats);

// 2. GENERAL ROUTES
router.get("/", auth, getItems);
router.post("/", auth, createItem);

// 3. DYNAMIC ROUTES (LAST)
router.get("/:id", auth, getItemById);
router.put("/:id", auth, updateItem);
router.delete("/:id", auth, deleteItem);

module.exports = router;
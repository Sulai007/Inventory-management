const express = require("express");
const router = express();
const {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../Controllers/product-controller");
const { requireAuth, authZ } = require("../middleware/authMiddleware");
// const roles = ["admin", "keeper"];

router.post("/products", requireAuth, authZ("admin", "keeper"), createProduct);
router.get(
  "/products",
  requireAuth,
  authZ("admin", "keeper", "user"),
  getAllProducts,
);
router.get("/products", requireAuth, getSingleProduct);
router.put("/products", requireAuth, authZ("admin"), updateProduct);
router.delete("/products", requireAuth, authZ("admin"), deleteProduct);

module.exports = router;

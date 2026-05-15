const express = require("express");
const router = express();
const {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../Controllers/product-controller");

router.post("/products", createProduct);
router.get("/products", getAllProducts);
router.get("/products", getSingleProduct);
router.put("/products", updateProduct);
router.delete("/products", deleteProduct);

module.exports = router;

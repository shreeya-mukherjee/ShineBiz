const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const auth = require("../middleware/auth");
const { getProducts, createProduct, deleteProduct, myProducts } = require("../controllers/marketplaceController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, `${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

router.get("/products", getProducts);
router.post("/products", auth, upload.single("image"), createProduct);
router.delete("/products/:id", auth, deleteProduct);
router.get("/my-products", auth, myProducts);

module.exports = router;

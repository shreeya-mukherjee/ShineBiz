const router = require("express").Router();
const { generate } = require("../controllers/brandingController");

router.post("/generate", generate);

module.exports = router;

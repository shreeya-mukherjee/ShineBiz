const router = require("express").Router();
const { generate } = require("../controllers/ideasController");

router.post("/generate", generate);

module.exports = router;

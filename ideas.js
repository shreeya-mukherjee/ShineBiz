const router = require("express").Router();
const { chat } = require("../controllers/mentorController");

router.post("/chat", chat);

module.exports = router;

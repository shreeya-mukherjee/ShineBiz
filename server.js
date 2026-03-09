const router = require("express").Router();
const { calculate } = require("../controllers/financeController");

router.post("/calculate", calculate);

module.exports = router;

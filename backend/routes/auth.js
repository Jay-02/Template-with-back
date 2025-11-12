// routes/taskRoutes.js
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post('/Signup', authController.signupUser);
router.post('/Login',authController.Login)



module.exports = router;

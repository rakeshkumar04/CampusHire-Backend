const express = require("express");

const router = express.Router();

const {registerUser, getUsers} = require("../controller/user.controller");

router.post("/register", registerUser);
router.post("/get-user", getUsers);

module.exports = router;
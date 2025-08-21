const express = require("express");
const router = express.Router();
const controller = require("../controllers/user.controllers");

router.get("/", controller.getUsers);
router.post("/", controller.addUser);
router.get("/:id", controller.getUsersById);
router.delete("/:id", controller.deleteUser);
router.put("/:id", controller.editUser);

module.exports = router;

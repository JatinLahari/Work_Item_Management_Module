const express = require("express");
const router = express.Router();
const workItemController = require("../controllers/workItem.controller");
const { workItemRules, validate } = require("../middleware/validate");

router.post("/", workItemRules, validate, workItemController.createItem);
router.get("/", workItemController.getAllItems);
router.get("/:id", workItemController.getOneItem);
router.put("/:id", workItemRules, validate, workItemController.updateItem);
router.patch("/:id/status", workItemController.updateItemStatus);
router.delete("/:id", workItemController.removeItem);

module.exports = router;
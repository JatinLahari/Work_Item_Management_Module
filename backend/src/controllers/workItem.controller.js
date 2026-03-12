const workItemService = require('../services/workItem.service')

const createItem = async (req, res, next) => {
  try {
    const item = await workItemService.createWorkItem(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}

const getAllItems = async(req, res, next) => {
  try {
    const result = await workItemService.getAllWorkItems(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}

const getOneItem = async (req, res, next) => {
  try {
    const item = await workItemService.getWorkItemById(req.params.id);
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

const updateItem = async (req, res, next) => {
  try {
    const item = await workItemService.updateWorkItem(req.params.id, req.body);
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

const updateItemStatus = async (req, res, next) => {
  try {
    const item = await workItemService.updateWorkItemStatus(req.params.id, req.body.status);
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

const removeItem = async (req, res, next) => {
  try {
    await workItemService.removeWorkItem(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = { createItem, getAllItems, getOneItem, updateItem, updateItemStatus, removeItem};
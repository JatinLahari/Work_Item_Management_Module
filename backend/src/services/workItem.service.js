const workitemModel = require("../models/workitem.model");

const createWorkItem = async (data) => {
  return await workitemModel.create(data);
};

const getAllWorkItems = async ({search, status, priority, sortBy="createdAt", order='desc', page=1, limit=1})=> {
  const query = {};
  if (search) query.$text = { $search: search };
  if (status) query.status = status;
  if (priority) query.priority = priority;

  const sort = { [sortBy]: order === "asc" ? 1 : -1 };
  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    workitemModel.find(query).sort(sort).skip(skip).limit(Number(limit)),
    workitemModel.countDocuments(query),
  ]);

  return { items, total, page: Number(page), limit: Number(limit) };
}

const getWorkItemById = async (id) => {
  const item = await workitemModel.findById(id);
  if (!item) {
    const err = new Error("Work item not found");
    err.statusCode = 404;
    throw err;
  }
  return item;
};

const updateWorkItem = async (id, data) => {
  const item = await workitemModel.findById(id);
  if (!item) {
    const err = new Error("Work item not found");
    err.statusCode = 404;
    throw err;
  }
  Object.assign(item, data);
  await item.save();
  return item;
};

const updateWorkItemStatus = async (id, status) => {
  const item = await workitemModel.findById(id);
  if (!item) {
    const err = new Error("Work item not found");
    err.statusCode = 404;
    throw err;
  }
  Object.assign(item, {status});
  await item.save();
  return item;
};

const removeWorkItem = async (id) => {
  const item = await workitemModel.findByIdAndDelete(id);
  if (!item) {
    const err = new Error("Work item not found");
    err.statusCode = 404;
    throw err;
  }
  return item;
};

module.exports = { getAllWorkItems, getWorkItemById, createWorkItem, updateWorkItem, updateWorkItemStatus, removeWorkItem };
const Task = require("../models/task.model");


const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.findAll({
      where: { userId: req.user.userId },
      order: [["createdAt", "DESC"]],
    });
    res.status(200).json({ data: tasks });
  } catch (err) {
    next(err);
  }
};


const getTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ statusCode: 404, message: "Vazifa topilmadi" });
    if (task.userId !== req.user.userId)
      return res.status(403).json({ statusCode: 403, message: "Bu vazifaga ruxsatingiz yo'q" });
    res.status(200).json({ data: task });
  } catch (err) {
    next(err);
  }
};


const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    const task = await Task.create({
      userId: req.user.userId,
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });
    res.status(201).json({ data: task, message: "Vazifa muvaffaqiyatli yaratildi" });
  } catch (err) {
    next(err);
  }
};


const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ statusCode: 404, message: "Vazifa topilmadi" });
    if (task.userId !== req.user.userId)
      return res.status(403).json({ statusCode: 403, message: "Bu vazifaga ruxsatingiz yo'q" });

    const { title, description, status, priority, dueDate } = req.body;
    await task.update({ title, description, status, priority, dueDate });
    res.status(200).json({ data: task, message: "Vazifa muvaffaqiyatli yangilandi" });
  } catch (err) {
    next(err);
  }
};


const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ statusCode: 404, message: "Vazifa topilmadi" });
    if (task.userId !== req.user.userId)
      return res.status(403).json({ statusCode: 403, message: "Bu vazifaga ruxsatingiz yo'q" });

    await task.destroy();
    res.status(200).json({ message: "Vazifa muvaffaqiyatli o'chirildi" });
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ statusCode: 404, message: "Vazifa topilmadi" });
    if (task.userId !== req.user.userId)
      return res.status(403).json({ statusCode: 403, message: "Bu vazifaga ruxsatingiz yo'q" });

    await task.update({ status: req.body.status });
    res.status(200).json({ data: { _id: task.id, status: task.status }, message: "Vazifa holati yangilandi" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask, updateStatus };

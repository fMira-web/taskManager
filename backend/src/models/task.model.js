const { DataTypes } = require("sequelize");
const sequelize = require("./index");
const User = require("./user.model");

const Task = sequelize.define("Task", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: "" },
  status: {
    type: DataTypes.ENUM("TODO", "IN_PROGRESS", "DONE"),
    defaultValue: "TODO",
  },
  priority: {
    type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH"),
    defaultValue: "MEDIUM",
  },
  dueDate: { type: DataTypes.DATE, defaultValue: null },
}, {
  timestamps: true,
});

User.hasMany(Task, { foreignKey: "userId" });
Task.belongsTo(User, { foreignKey: "userId" });

module.exports = Task;

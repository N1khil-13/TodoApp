const Todo = require('../models/todo');

exports.createTodo = async (req, res) => {
  const todo = await Todo.create({ ...req.body, user: req.user._id });
  res.status(201).json(todo);
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user._id });
  res.json(todos);
};

exports.updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });

  if (todo.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Access denied' });

  const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

exports.deleteTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });

  if (todo.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Access denied' });

  await todo.deleteOne();
  res.json({ message: 'Todo deleted successfully' });
};

exports.getAllTodos = async (req, res) => {
  const todos = await Todo.find().populate('user', 'username');
  res.json(todos);
};

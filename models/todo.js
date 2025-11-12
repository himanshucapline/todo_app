// models/Todo.js
const TodoRepository = require("../repo/todorepo");

class Todo {
  static async getAll() {
    return await TodoRepository.getAll();
  }

  static async create(title) {
    return await TodoRepository.create(title);
  }

  static async update(id, completed) {
    return await TodoRepository.update(id, completed);
  }

  static async delete(id) {
    return await TodoRepository.delete(id);
  }
}

module.exports = Todo;

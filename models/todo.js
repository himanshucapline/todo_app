// models/Todo.js
const TodoRepository = require("../repo/todorepo");

class Todo {
  static async getAll() {
    return await TodoRepository.getAll();
  }

  static async create(title,description,status) {
    return await TodoRepository.create(title,description,status);
  }

  static async update(id, completed) {
    return await TodoRepository.update(id, completed);
  }

  static async delete(id) {
    return await TodoRepository.delete(id);
  }

  static async getById(id) {
    return await TodoRepository.getById(id);
  }
}

module.exports = Todo;

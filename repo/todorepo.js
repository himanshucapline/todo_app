// repositories/todoRepository.js
const db = require("../db");

class TodoRepository {
  static getAll() {
    return new Promise((resolve, reject) => {
      db.query("SELECT * FROM todos", (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  static create(title) {
    return new Promise((resolve, reject) => {
      db.query("INSERT INTO todos (title) VALUES (?)", [title], (err, result) => {
        if (err) reject(err);
        else resolve({ id: result.insertId, title, completed: false });
      });
    });
  }

  static update(id, completed) {
    return new Promise((resolve, reject) => {
      db.query("UPDATE todos SET completed = ? WHERE id = ?", [completed, id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      db.query("DELETE FROM todos WHERE id = ?", [id], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  }
}

module.exports = TodoRepository;

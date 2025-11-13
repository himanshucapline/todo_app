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

    static create(title, description, status = false) {
        return new Promise((resolve, reject) => {
            const sql = "INSERT INTO todos (title, description, status) VALUES (?, ?, ?)";
            const values = [title, description, status];

            db.query(sql, values, (err, result) => {
                if (err) {
                    reject(err);
                } else {
                    resolve({
                        id: result.insertId,
                        title,
                        description,
                        status,
                        created_at: new Date()
                    });
                }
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

    static getById(id) {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM todos WHERE id = ?", [id], (err, results) => {
                if (err) reject(err);
                else resolve(results[0]);
            });
        });
    }
}

module.exports = TodoRepository;

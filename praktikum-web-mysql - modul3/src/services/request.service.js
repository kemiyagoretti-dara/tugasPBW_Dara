// src/services/request.service.js
const pool = require('../config/db');
class RequestService {
    async createRequest(userId, title, authorName, reason) {
        const sql = 'INSERT INTO book_requests (user_id, title, author_name, reason) VALUES (?, ?, ?, ?)';
        const [result] = await pool.execute(sql, [userId, title, authorName, reason]);
        return result.insertId;
    }
    async getAllRequests() {
        const sql = 'SELECT book_requests.*, users.name AS member_name FROM book_requests JOIN users ON book_requests.user_id = users.id';
        const [rows] = await pool.execute(sql);
        return rows;
    }

    // Mengubah status usulan buku
    async updateRequestStatus(id, status) {
        const sql = 'UPDATE book_requests SET status = ? WHERE id = ?';

        // Menjalankan query dengan Parameterized Query
        const [result] = await pool.execute(sql, [status, id]);

        // Mengembalikan true jika data berhasil diperbarui
        return result.affectedRows > 0;
    }

}
module.exports = new RequestService();

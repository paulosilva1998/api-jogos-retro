const db = require('../config/database');

const Jogo = {
    async findAll() {
        const [rows] = await db.execute('SELECT * FROM jogos');
        return rows;
    },
    async findById(id) {
        const [rows] = await db.execute('SELECT * FROM jogos WHERE id = ?', [id]);
        return rows[0];
    },
    async create(data) {
        const sql = 'INSERT INTO jogos (nome, plataforma, ano_lancamento) VALUES (?, ?, ?)';
        const [result] = await db.execute(sql, [data.nome, data.plataforma, data.ano_lancamento]);
        return result;
    },
    async update(id, data) {
        const sql = 'UPDATE jogos SET nome = ?, plataforma = ?, ano_lancamento = ? WHERE id = ?';
        await db.execute(sql, [data.nome, data.plataforma, data.ano_lancamento, id]);
    },
    async delete(id) {
        await db.execute('DELETE FROM jogos WHERE id = ?', [id]);
    }
};

module.exports = Jogo;
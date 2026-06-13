const db = require('../config/database');

const Jogador = {
    async findAll() {
        const [rows] = await db.execute('SELECT * FROM jogadores');
        return rows;
    },
    async create(data) {
        const sql = 'INSERT INTO jogadores (nome, nickname) VALUES (?, ?)';
        const [result] = await db.execute(sql, [data.nome, data.nickname]);
        return result;
    }
};

module.exports = Jogador;
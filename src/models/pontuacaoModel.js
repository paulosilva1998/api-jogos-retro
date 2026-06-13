const db = require('../config/database');

const Pontuacao = {
    async create(data) {
        const sql = 'INSERT INTO pontuacoes (jogo_id, jogador_id, pontuacao) VALUES (?, ?, ?)';
        const [result] = await db.execute(sql, [data.jogo_id, data.jogador_id, data.pontuacao]);
        return result;
    },

    async getRankingByJogo(jogo_id) {
        const sql = `
            SELECT p.pontuacao, j.nickname, p.data_registro 
            FROM pontuacoes p
            JOIN jogadores j ON p.jogador_id = j.id
            WHERE p.jogo_id = ?
            ORDER BY p.pontuacao DESC
            LIMIT 10`;
        const [rows] = await db.execute(sql, [jogo_id]);
        return rows;
    },

    async getJogosPopulares() {
        const sql = `
            SELECT j.nome, COUNT(p.id) as total_pontuacoes
            FROM jogos j
            LEFT JOIN pontuacoes p ON j.id = p.jogo_id
            GROUP BY j.id
            ORDER BY total_pontuacoes DESC
            LIMIT 3`;
        const [rows] = await db.execute(sql);
        return rows;
    }
};

module.exports = Pontuacao;
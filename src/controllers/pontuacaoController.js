const Pontuacao = require('../models/pontuacaoModel');

exports.registrarPontuacao = async (req, res) => {
    try {
        const { jogo_id, jogador_id, pontuacao } = req.body;

        if (pontuacao < 0) {
            return res.status(400).json({ error: "A pontuação não pode ser negativa." });
        }

        await Pontuacao.create({ jogo_id, jogador_id, pontuacao });
        res.status(201).json({ message: "Pontuação registrada com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao registrar pontuação. Verifique se o jogo e jogador existem." });
    }
};

exports.listarRanking = async (req, res) => {
    try {
        const ranking = await Pontuacao.getRankingByJogo(req.params.idJogo);
        res.json(ranking);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar ranking." });
    }
}; 

exports.listarPopulares = async (req, res) => {
    try {
        const populares = await Pontuacao.getJogosPopulares();
        res.json(populares);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar jogos populares." });
    }
};
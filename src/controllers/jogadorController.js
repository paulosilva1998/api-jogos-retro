const Jogador = require('../models/jogadorModel');

exports.listarTodos = async (req, res) => {
    try {
        const jogadores = await Jogador.findAll();
        res.json(jogadores);
    } catch (error) {
        res.status(500).json({ error: "Erro ao listar jogadores." });
    }
};

exports.criar = async (req, res) => {
    try {
        const { nome, nickname } = req.body;
        if (!nome || !nickname) return res.status(400).json({ error: "Nome e nickname são obrigatórios." });

        await Jogador.create({ nome, nickname });
        res.status(201).json({ message: "Jogador cadastrado!" });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: "Este nickname já está em uso." });
        }
        res.status(500).json({ error: "Erro ao cadastrar jogador." });
    }
};
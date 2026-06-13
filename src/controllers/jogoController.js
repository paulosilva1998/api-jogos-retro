const Jogo = require('../models/jogoModel');

exports.listarTodos = async (req, res) => {
    try {
        const jogos = await Jogo.findAll();
        res.json(jogos);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar jogos." });
    }
};

exports.buscarPorId = async (req, res) => {
    try {
        const jogo = await Jogo.findById(req.params.id);
        if (!jogo) return res.status(404).json({ error: "Jogo não encontrado." });
        res.json(jogo);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar jogo." });
    }
};

exports.criar = async (req, res) => {
    try {
        const { nome, plataforma, ano_lancamento } = req.body;
        const anoAtual = new Date().getFullYear();

        if (!nome) return res.status(400).json({ error: "Nome é obrigatório." });
        if (ano_lancamento > anoAtual) return res.status(400).json({ error: "Ano de lançamento inválido." });

        await Jogo.create({ nome, plataforma, ano_lancamento });
        res.status(201).json({ message: "Jogo criado com sucesso!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao criar jogo." });
    }
};

exports.atualizar = async (req, res) => {
    try {
        await Jogo.update(req.params.id, req.body);
        res.json({ message: "Jogo atualizado!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao atualizar." });
    }
};

exports.excluir = async (req, res) => {
    try {
        await Jogo.delete(req.params.id);
        res.json({ message: "Jogo excluído!" });
    } catch (error) {
        res.status(500).json({ error: "Erro ao excluir." });
    }
};
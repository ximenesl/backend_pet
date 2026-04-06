const Diario = require('../models/Diario');

exports.listarDiarios = async (req, res) => {
    const diarios = await Diario.find();
    res.json(diarios);
}

exports.listarDiario = async (req, res) => {
    const diario = await Diario.findById(req.params.id);
    res.json(diario);

}

exports.criarDiario = async (req, res) => {
    const diario = await Diario.create(req.body);
    res.status(201).json(diario);

}

exports.editarDiario = async (req, res) => {
    const diario = await Diario.findByIdAndUpdate(req.params.id, req.body);
    res.json(diario);

}

exports.deletarDiario = async (req, res) => {
    const diario = await Diario.findByIdAndDelete(req.params.id);
    res.json({mensagem: "Diário deletado com sucesso!"});

}
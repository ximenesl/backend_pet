const mongoose = require('mongoose');

const diarioSchema = new mongoose.Schema(
    {
        titulo: {type: String, required: true},
        descricao: {type: String, required: true},
        data: {type: Date, required: true}

    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Diario', diarioSchema)
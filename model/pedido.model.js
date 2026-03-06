const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pedido = sequelize.define('Pedido', {
    descricao: {
        type: DataTypes.STRING,
        allowNull: false
    },
    valorTotal: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

module.exports = Pedido;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false   
    },
    CPF: {
        type: DataTypes.STRING,
        allowNull: true   //pode null
    }
});




module.exports = Usuario;

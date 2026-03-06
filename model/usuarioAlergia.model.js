//Tem que criar para servir de ponte entre usuario e alergia!

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const UsuarioAlergia = sequelize.define('UsuarioAlergia', {}, {
    timestamps: false
});

module.exports = UsuarioAlergia;

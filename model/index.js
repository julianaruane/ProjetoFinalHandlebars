const sequelize = require('../config/database');


//IMPORTAÇÕES AQUI:
const Usuario = require('./usuario.model');
const Alergia = require('./alergia.model');
const UsuarioAlergia = require('./usuarioAlergia.model');

//----------------------------------------------------N:M----------------------------------------

//um usuario tem muitas alergias
Usuario.belongsToMany(Alergia, {
    through: UsuarioAlergia,
    foreignKey: 'usuarioId',
    otherKey: 'alergiaId'
});

//alergias pertencem a muitos usuarios
Alergia.belongsToMany(Usuario, {
    through: UsuarioAlergia,
    foreignKey: 'alergiaId',
    otherKey: 'usuarioId'
});

module.exports = {
    Usuario,
    Alergia,
    UsuarioAlergia
};

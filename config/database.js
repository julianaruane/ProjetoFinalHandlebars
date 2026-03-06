const Sequelize = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'

});

module.exports = sequelize;


//model é uma estuura que possue metodos pra modificar o bd
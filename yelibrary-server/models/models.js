const sequelize = require('../db')
const {DataTypes} = require('sequelize')

const User = sequelize.define('user', {
    id: {type: DataTypes.INTEGER, primaryKey:true, autoIncrement: true},
    username: {type: DataTypes.STRING, unique: true, allowNull: false},
    password: {type: DataTypes.STRING}
})

const UserLibrary = sequelize.define('user_library', {
    id: {type: DataTypes.INTEGER, primaryKey:true, autoIncrement: true},
    user_id: {type: DataTypes.INTEGER},
    content_type: {type: DataTypes.STRING},
    api_source: {type: DataTypes.STRING},
    external_id: {type: DataTypes.STRING}
})  

const Favourite = sequelize.define('favourite', {
    id: {type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true},
    user_id: {type: DataTypes.INTEGER},
    content_type: {type: DataTypes.STRING},
    api_source: {type: DataTypes.STRING},
    external_id: {type: DataTypes.STRING}
})


User.hasOne(UserLibrary)
UserLibrary.belongsTo(User)

User.hasMany(Favourite)
Favourite.belongsTo(User)

module.exports = {
    User,
    UserLibrary,
    Favourite
}
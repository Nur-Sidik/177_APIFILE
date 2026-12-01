module.exports=(sequelize, DataTypes) => {
    const Komik = sequelize.define("Komik", {
        id:{
            type : DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey: true
        },
        title:{
            type: DataTypes.STRING,
            allowNull:false,
        },
        description:{
            type:DataTypes.STRING,
        },
        author:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        tahun_terbit: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        gambar: {
            type: DataTypes.STRING,
            allowNull: true
        },
        penulis_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "komik",
        timestamps: true
    });
    Komik.associate = (models) => {
        Komik.belongsTo(models.Penulis, {
            foreignKey: "penulis_id",
            as: "penulis"
        });
    };
    return Komik;
};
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
        Komik.belongsToMany(models.Genre, {
            through: "Komik_Genre",
            foreignKey: "komik_id",
            otherKey: "genre_id",
            as: "genres"
        });
    };
    return Komik;
};
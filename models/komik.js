module.exports = (sequelize, DataTypes) => {
  const Komik = sequelize.define("Komik", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    judul: {
      type: DataTypes.STRING,
      allowNull: false
    },
    deskripsi: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    penulisId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    genreId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: "komiks",
    timestamps: true
  });

  Komik.associate = (models) => {
    Komik.belongsTo(models.Penulis, {
      foreignKey: "penulisId",
      as: "penulis"
    });
    Komik.belongsTo(models.Genre, {
      foreignKey: "genreId",
      as: "genre"
    });
  };

  return Komik;
};

module.exports = (sequelize, DataTypes) => {
  const Genre = sequelize.define("Genre", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nama_genre: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: "genres",
    timestamps: true
  });

  Genre.associate = (models) => {
    Genre.hasMany(models.Komik, {
      foreignKey: "genreId",
      as: "komiks"
    });
  };

  return Genre;
};

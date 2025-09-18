module.exports = (sequelize, DataTypes) => {
  const SpecialistOfficeSummaryModel = sequelize.define(
    "specialist_office_summary_details",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      elligiblity_details_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      specalist_summary_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      value: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      note: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      created_by: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      modified_by: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      createdAt: "created_date",
      updatedAt: "modified_date",
    }
  );
  return SpecialistOfficeSummaryModel;
};

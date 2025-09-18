module.exports = (sequelize, DataTypes) => {
  const PlanCoverageSummaryModel = sequelize.define(
    "plan_coverage_summary_details",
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
      status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      effective_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      expiry_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      plan_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      group_number: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      plan_network_name: {
        type: DataTypes.STRING,
        allowNull:  true,
      },
      plan_number: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      patient_gender: {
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
  return PlanCoverageSummaryModel;
};

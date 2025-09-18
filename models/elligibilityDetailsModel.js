module.exports = (sequelize, DataTypes) => {
  const ElligibilityDetailsModel = sequelize.define(
    "elligibility_details",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      file_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      user_login_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      payer_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      payer_code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      provider_first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      provider_last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      provider_npi: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      patient_first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      patient_last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      patient_dob: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      patient_member_id: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      is_subsriber_patient: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      dos_start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      dos_end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      practice_type: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      service: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      eligibilty_status: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      address_line1: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      address_line2: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      service_status: {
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
  return ElligibilityDetailsModel;
};

module.exports = (sequelize, DataTypes) => {
  const PCPAuthInfoSummaryModal = sequelize.define(
    "pcp_auth_info_summary_details",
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
      primary_care_provider_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      start_date: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      end_date: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      innet_hbpc_authorization_info: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      outnet_hbpc_authorization_info: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      umo_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      umo_phone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      facility_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      pcp_address: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      pcp_city: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      pcp_state: {
        type: DataTypes.STRING,
        allowNull:  true,
      },
      pcp_zipcode: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      aid_code: {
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
  return PCPAuthInfoSummaryModal;
};

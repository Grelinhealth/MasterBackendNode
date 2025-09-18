const { where } = require("sequelize");
const logger = require("../config/loggerApi.js");
const { db,sequelize } = require("../models");

const elligibilityModel = db.elligibilityDetailsModel;
const planCoverageSummaryModel = db.planCoverageSummaryModel;
const specialistOfficeSummaryModel = db.specialistOfficeSummaryModel;
const hbpcDeductibleOopSummaryModel = db.hbpcDeductibleOopSummaryModel;
const pcpAuthInfoSummaryModel = db.pcpAuthInfoSummaryModal;
const primaryCareSummaryModel = db.primaryCareSummaryModel;

const createElligibilityDetails = async (elligibilityDetails) => {
  try {
    const elligibility = await elligibilityModel.create(elligibilityDetails);
    return elligibility;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - createElligibilityDetails",
      error
    );
  }
};

const bulkCreateElligibilityDetails = async (elligibilityDetails) => {
  try {
    const elligibility = await elligibilityModel.bulkCreate(
      elligibilityDetails
    );
    return elligibility;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - bulkCreateElligibilityDetails",
      error
    );
  }
};

const getAllElligibilityDetails = async (fileId) => {
  try {
    const elligibility = await elligibilityModel.findAll({
      where: { file_id: fileId },
    });
    return elligibility;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - getAllElligibilityDetails",
      error
    );
  }
};

const updateElligibilityDetails = async (elligibilityDetails, id) => {
  try {
    const elligibility = await elligibilityModel.update(elligibilityDetails, {
      where: { id: id },
    });
    return elligibility;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - updateElligibilityDetails",
      error
    );
  }
};

const getAllDetails = async () => {
  try {
    const elligibility = await elligibilityModel.findAll({
      include: [
        {
          model: planCoverageSummaryModel,
        },
        {
          model: specialistOfficeSummaryModel,
        },
        {
          model: hbpcDeductibleOopSummaryModel,
        },
        {
          model: pcpAuthInfoSummaryModel,
        },
        {
          model: primaryCareSummaryModel,
        }
      ],
    });
    return elligibility;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - getAllDetails",
      error
    );
  }
};

const getDashboardCount = async () => {
  try {
    const results = await sequelize.query(
      `
  SELECT 
    COUNT(*) AS totalpatientsentforverfication,
    SUM(CASE 
        WHEN eligibilty_status IN ('Active', 'Inactive') THEN 1 
        ELSE 0 
    END) AS totalverificationcompleted,
    SUM(CASE 
        WHEN eligibilty_status = 'Active' THEN 1 
        ELSE 0 
    END) AS elliglepatient,
    SUM(CASE 
        WHEN eligibilty_status = 'Inactive' THEN 1 
        ELSE 0 
    END) AS inelliglepatient,
    SUM(CASE 
        WHEN eligibilty_status = 'Pending' THEN 1 
        ELSE 0 
    END) AS pending
  FROM elligibility_details;
`,
      {
        type: sequelize.QueryTypes.SELECT,
      }
    );
    return results;
  } catch (error) {
    logger.error(
      "Error occured in elligibilityRepository - getDashboardCount",
      error
    );
  }
};
module.exports = {
  createElligibilityDetails,
  bulkCreateElligibilityDetails,
  getAllElligibilityDetails,
  updateElligibilityDetails,
  getAllDetails,
  getDashboardCount
};

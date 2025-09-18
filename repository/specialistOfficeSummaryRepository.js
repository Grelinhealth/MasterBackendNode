const logger = require("../config/loggerApi.js");
const { db } = require("../models");

const specialistOfficeSummaryModel = db.specialistOfficeSummaryModel;

const createSpecialistOfficeSummary = async (specialistOfficeSummary) => {
  try {
    return await specialistOfficeSummaryModel.bulkCreate(specialistOfficeSummary);
  } catch (error) {
    logger.error("Error occured in specialistOfficeSummaryRepository - createSpecialistOfficeSummary", error);
  }
};

module.exports = {
  createSpecialistOfficeSummary,
};
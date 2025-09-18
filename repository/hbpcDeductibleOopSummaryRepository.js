const logger = require("../config/loggerApi.js");
const { db } = require("../models");

const hbpcDeductibleOopSummaryModel = db.hbpcDeductibleOopSummaryModel;

const createHbpcDeductibleOopSummary = async (hbpcDeductibleOopSummary) => {
  try {
    return await hbpcDeductibleOopSummaryModel.bulkCreate(hbpcDeductibleOopSummary);
  } catch (error) {
    logger.error("Error occured in hbpcDeductibleOopSummaryRepository - createHbpcDeductibleOopSummary", error);
  }
};

module.exports = {
  createHbpcDeductibleOopSummary,
};
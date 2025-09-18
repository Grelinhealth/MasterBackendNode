const logger = require("../config/loggerApi.js");
const { db } = require("../models");


const primaryCareSummaryModel = db.primaryCareSummaryModel;

const createPrimaryCareSummary = async (primaryCareSummary) => {
  try {
    return await primaryCareSummaryModel.bulkCreate(primaryCareSummary);
  } catch (error) {
    logger.error("Error occured in primaryCareSummaryRepository - createPrimaryCareSummary", error);
  }
};

module.exports = {
  createPrimaryCareSummary,
};
const logger = require("../config/loggerApi.js");
const { db } = require("../models");

const planCoverageSummaryModel = db.planCoverageSummaryModel;

const createPlanCoverageSummary = async (planCoverageSummary) => {
  try {
    return await planCoverageSummaryModel.create(planCoverageSummary);
  } catch (error) {
    logger.error("Error occured in planCoverageSummaryRepository - createPlanCoverageSummary", error);
  }
};



module.exports = {
  createPlanCoverageSummary,
};
const logger = require("../config/loggerApi.js");
const { db } = require("../models");

const pcpAuthInfoSummaryModel = db.pcpAuthInfoSummaryModal;

const createPcpAuthInfoSummary = async (pcpAuthInfoSummary) => {
  try {
    return await pcpAuthInfoSummaryModel.create(pcpAuthInfoSummary);
  } catch (error) {
    logger.error("Error occured in pcpAuthInfoSummaryRepository - createPcpAuthInfoSummary", error);
  }
};

module.exports = {
  createPcpAuthInfoSummary,
};
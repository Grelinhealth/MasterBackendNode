const { default: map } = require("read-excel-file/map");
const axios = require("axios");
const logger = require("../config/loggerApi.js");
const mappers = require("../mappers");
const elligibilityRepository = require("../repository/elligibilityRepository");
const planCoverageSummaryRepository = require("../repository/planCoverageSummaryRepository");
const specialistOfficeSummaryRepository = require("../repository/specialistOfficeSummaryRepository");
const hbpcDeductibleOopSummaryRepository = require("../repository/hbpcDeductibleOopSummaryRepository");
const pcpAuthInfoSummaryRepository = require("../repository/pcpAuthInfoSummaryRepository");
const primaryCareSummaryRepository = require("../repository/primarycareSummaryRepository");

const uploadFile = async (arr, decoded, res) => {
  try {
    logger.info("Enter in elligibilityController - uploadFile");
    let elligibiltyRecords = await mappers.mapElligibilityDetails(arr, decoded);
    let elligibilityResult =
      await elligibilityRepository.bulkCreateElligibilityDetails(
        elligibiltyRecords
      );
    if (elligibilityResult) {
      checkElligibility(elligibiltyRecords[0].file_id);
      return "Elligibility Process is saved ";
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const checkElligibility = async (fileId) => {
  try {
    logger.info("Enter in eligibilityService - checkEligibility");
    const eligibilityList =
      await elligibilityRepository.getAllElligibilityDetails(fileId);
    const token = await pverifyToken();
    if (eligibilityList.length > 0) {
      await Promise.all(
        eligibilityList.map(async (item) => {
          try {
            const checkEligibilityInfo = await mappers.checkElligibilityInfo(
              item
            );
            let info = JSON.stringify(checkEligibilityInfo);
            const response = await axios.post(
              "https://api.pverify.com/api/EligibilitySummary",
              info,
              {
                headers: {
                  Authorization:`Bearer ${token}`,
                  "Client-API-Id": "d052e7b8-036c-4953-9a3f-ae31df93799c",
                  "Content-Type": "application/json",
                },
              }
            );
            console.log(response.data);
            const result = await mappers.setElligibilityInfo(
              response.data,
              item
            );
            console.log(result);
            await elligibilityRepository.updateElligibilityDetails(
              result.demographic_info,
              item.id
            );
            await planCoverageSummaryRepository.createPlanCoverageSummary(
              result.plan_coverage_info
            );
            await specialistOfficeSummaryRepository.createSpecialistOfficeSummary(
              result.specialist_office_summaries
            );
            await hbpcDeductibleOopSummaryRepository.createHbpcDeductibleOopSummary(
              result.hbpc_oop_summaries
            );
            await pcpAuthInfoSummaryRepository.createPcpAuthInfoSummary(
              result.pcp_auth_info
            );
            await primaryCareSummaryRepository.createPrimaryCareSummary(
              result.primary_care_summaries
            );

          } catch (err) {
            console.error("Error processing item:", item, err.message);
          }
        })
      );
    }
  } catch (error) {
    console.error(
      "Error in eligibilityService - checkEligibility:",
      error.message
    );
  }
};

const getAllElligibilityDetails = async (req, res) => {
  try {
    logger.info("Enter in eligibilityService - getAllElligibilityDetails");
    const elligibilityDetails = await elligibilityRepository.getAllDetails();
    if (elligibilityDetails) {
      return elligibilityDetails;
    } else {
      return {
        message: "No elligibility details found",
      };
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "No elligibility details found" });
  }
};

const getDashboardCount = async (req, res) => {
  try {
    logger.info("Enter in eligibilityService - getDashboardCount");
    const elligibilityDetails =
      await elligibilityRepository.getDashboardCount();
    if (elligibilityDetails) {
      return elligibilityDetails;
    } else {
      return {
        message: "No elligibility details found",
      };
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "No elligibility details found" });
  }
};

const pverifyToken = async () => {
  try {
    logger.info("Enter in eligibilityService - pverifyToken");
    const params = new URLSearchParams();
    params.append("grant_type", "client_credentials");
    params.append("client_id", "d052e7b8-036c-4953-9a3f-ae31df93799c");
    params.append("client_secret", "FV4aw5RSnOgr2em2av61vELnC84Tw");

    const response = await fetch(`https://api.pverify.com/Token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params,
    });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get token: ${response.status} ${response.statusText} - ${errorText}`);
    }
    const data = await response.json();
    return data.access_token;

  } catch (error) {
    logger.error("Error in eligibilityService - pverifyToken:", error);
  }
};

module.exports = {
  uploadFile,
  getAllElligibilityDetails,
  getDashboardCount,
};

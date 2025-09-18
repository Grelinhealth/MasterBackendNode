const logger = require("./config/loggerApi.js");
const { db } = require("./models");
const moment = require("moment");

const serviceModel = db.serviceDetailsModel;

const mapOrganizationDetails = (orgDetails, decoded) => {
  try {
    return {
      org_name: orgDetails.facilityName,
      facility_name: orgDetails.facilityName,
      facility_type: orgDetails.facilityType,
      tax_id_ein: orgDetails.taxId,
      npi_number: orgDetails.npiNumber,
      license_number: orgDetails.licenseNumber,
      license_state: orgDetails.licenseState,
      phone_number: orgDetails.phoneNumber,
      fax_number: orgDetails.faxNumber,
      website_url: orgDetails.websiteUrl,
      is_active: true,
      created_by: decoded.username,
      modified_by: decoded.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapOrganizationDetails", error);
  }
};

const mapOrganizationAddress = (orgDetails, decoded, orgId) => {
  try {
    return {
      org_id: orgId,
      street_address: orgDetails.streetAddress,
      city: orgDetails.city,
      state: orgDetails.state,
      zip_code: orgDetails.zipCode,
      is_active: true,
      created_by: decoded.username,
      modified_by: decoded.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapOrganizationAddress", error);
  }
};

const mapContactDetails = (primaryContact, decoded, orgId, type) => {
  try {
    return {
      org_id: orgId,
      type: primaryContact.preferredContact ? "primary" : "technical",
      full_name: primaryContact.fullName,
      title: primaryContact.title,
      phone_number: primaryContact.phoneNumber,
      email: primaryContact.email,
      preferred_method: primaryContact.preferredContact || null,
      is_active: true,
      created_by: decoded.username,
      modified_by: decoded.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapContactDetails", error);
  }
};

const orgmapservicesInfo = async (servicesRequired, decoded, orgId) => {
  try {
    // Step 1: Extract only the active service keys

    // Step 2: Query matching services from DB
    const matchedServices = await serviceModel.findAll({
      where: {
        name: servicesRequired, // assuming service_name is a valid DB column
      },
    });

    // Step 3: Map and simulate async task (or perform one)
    const mappedRecords = await Promise.all(
      matchedServices.map(async (service) => {
        const newRecord = {
          org_id: orgId,
          service_id: service.id,
          is_active: true,
          created_by: decoded.username,
          modified_by: decoded.username,
        };

        // Simulate async operation — can be replaced with real async call
        await Promise.resolve();

        return newRecord;
      })
    );

    // Step 4: Return the results
    return mappedRecords;
  } catch (error) {
    logger.error("Error occurred in mappers - orgmapservicesInfo", error);
    throw error; // rethrow for the caller to handle
  }
};

const mapProviders = async (providers, decoded, orgId) => {
  try {
    const Records = await Promise.all(
      providers.map(async (provider) => {
        const providerObj = {
          org_id: orgId,
          full_name: provider.fullName,
          specialty: provider.specialty,
          npi_number: provider.npiNumber,
          license_number: provider.stateLicenseNumber,
          board_certifications: provider.boardCertifications,
          affiliated_facility: provider.affiliatedFacility || null,
          is_active: true,
          created_by: decoded.username,
          modified_by: decoded.username,
        };
        // Optional: simulate async work
        await Promise.resolve(); // or call another async function here
        return providerObj;
      })
    );
    return Records;
  } catch (error) {
    logger.error("Error occured in mappers -mapProviders ", error);
  }
};

const mapSystemIntegration = (systemIntegration, decoded, orgId) => {
  try {
    return {
      org_id: orgId,
      ehr_system: systemIntegration.ehrSystem,
      practice_management_software: systemIntegration.practiceManagement,
      preferred_integration_method: systemIntegration.integrationMethod,
      is_active: true,
      created_by: decoded.username,
      modified_by: decoded.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapSystemIntegration", error);
  }
};

const mapPayerContracts = (payerContracts, decoded, orgId) => {
  try {
    return {
      org_id: orgId,
      major_payer_name: JSON.stringify(payerContracts.majorPayers),
      top_five_payer: JSON.stringify(payerContracts.topPayers),
      has_capitated_arrangements: payerContracts.hasRiskArrangements,
      is_active: true,
      created_by: decoded.username,
      modified_by: decoded.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapPayerContracts", error);
  }
};

const mapComplianceConsent = (complianceConsent, decoded, orgId) => {
  try {
    return {
      org_id: orgId,
      hipaa_confirmed: complianceConsent.hipaaCompliance,
      data_access_authorized: complianceConsent.dataAccess,
      terms_accepted: complianceConsent.termsAcceptance,
      is_active: true,
      created_by: decoded.username,
      modified_by: decoded.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapComplianceConsent", error);
  }
};

const mapOrgSignature = (authorizedSignature, decodeValue, orgId) => {
  try {
    const base64Data = authorizedSignature.signature.split(",")[1]; // Remove prefix
    const binaryData = Buffer.from(base64Data, "base64");
    return {
      org_id: orgId,
      signed_by: authorizedSignature.signatureName,
      signature_date: authorizedSignature.signatureDate,
      signature_url: binaryData,
      is_active: true,
      created_by: decodeValue.username,
      modified_by: decodeValue.username,
    };
  } catch (error) {
    logger.error("Error occured in mappers - mapOrgSignature", error);
  }
};

const mapElligibilityDetails = async (elligibilityDetails, decoded) => {
  try {
    const Records = await Promise.all(
      elligibilityDetails.map(async (details) => {
        const elligibilityArray = {
          file_id: details.file_id,
          user_login_id: decoded?.userId || 1,
          payer_name: details["Payer Name"],
          payer_code: details["Payer Code"],
          provider_first_name: details["Provider FirstName"],
          provider_last_name: details["Provider Last Name"],
          provider_npi: details["Provider NPI"],
          patient_first_name: details["Patient First Name"],
          patient_last_name: details["Patients Last Name"],
          patient_dob: details["Patient' DOB"],
          patient_member_id: details["Patient Member ID"],
          is_subsriber_patient: details["Is Subsriber is Patient"],
          dos_start_date: details["doS_StartDate"],
          dos_end_date: details["doS_EndDate"],
          practice_type: details["Practice Type"],
          service: details["Service"],
          eligibilty_status: "Pending",
          address_line1: null,
          address_line2: null,
          service_status: "Pending",
          is_active: true,
          created_by: decoded?.username || "admin",
          modified_by: decoded?.username || "admin",
        };
        // Optional: simulate async work
        await Promise.resolve(); // or call another async function here
        return elligibilityArray;
      })
    );
    return Records;
  } catch (error) {
    logger.error("Error occured in mappers - mapElligibilityDetails", error);
  }
};

const checkElligibilityInfo = async (data) => {
  try {
    return {
      payerCode: data.payer_code,
      provider: {
        firstName: data.provider_first_name,
        middleName: "",
        lastName: data.provider_last_name,
        npi: data.provider_npi,
        pin: "00000",
      },
      subscriber: {
        firstName: data.patient_first_name,
        middleName: "",
        lastName: data.patient_last_name,
        dob: moment(data.patient_dob).format("MM/DD/YYYY"),
        memberID: data.patient_member_id,
      },
      isSubscriberPatient: "True",
      doS_StartDate: moment(data.dos_start_date).format("MM/DD/YYYY"),
      doS_EndDate: moment(data.dos_end_date).format("MM/DD/YYYY"),
      requestSource: "RestAPI",
      PracticeTypeCode: data.practice_type,
      referenceId: "",
      Location: "",
      IncludeTextResponse: false,
    };
  } catch (error) {
    logger.error("Error occured in mappers - checkElligibilityInfo", error);
  }
};

const setElligibilityInfo = async (data, info) => {
  try {
    // Step 1: Map demographicInfo
    let demographicInfo = {
      eligibilty_status: data.PlanCoverageSummary.Status,
      address_line1: data.DemographicInfo.Subscriber.Address1,
      address_line2: data.DemographicInfo.Subscriber.Address2,
      service_status: "Active",
    };

    // Step 2: Map PlanCoverageInfo
    let PlanCoverageInfo = {
      elligiblity_details_id: info.id,
      status: data.PlanCoverageSummary.Status,
      effective_date: data.PlanCoverageSummary.EffectiveDate,
      expiry_date: data.PlanCoverageSummary.ExpiryDate,
      plan_name: data.PlanCoverageSummary.PlanName,
      group_number: data.PlanCoverageSummary.GroupNumber,
      plan_network_name: data.PlanCoverageSummary.PlanNetworkName,
      plan_number: data.PlanCoverageSummary.PlanNumber,
      patient_gender: data.PlanCoverageSummary.PatientGender,
      is_active: true,
      created_by: "admin",
      modified_by: "admin",
    };

    // Step 3: Map PCPAuthInfo (if any)
    let pcpAuthInfo = null;
    if (data.PCPAuthInfoSummary?.PrimaryCareProviderName != null) {
      pcpAuthInfo = {
        elligiblity_details_id: info.id,
        primary_care_provider_name:
          data.PCPAuthInfoSummary.PrimaryCareProviderName,
        start_date: data.PCPAuthInfoSummary.PCPStartDate,
        end_date: data.PCPAuthInfoSummary.PCPEndDate,
        phone_number: data.PCPAuthInfoSummary.PrimaryCareProviderPhoneNumber,
        innet_hbpc_authorization_info:
          data.PCPAuthInfoSummary.InNetHBPCAuthorizationInfo,
        outnet_hbpc_authorization_info:
          data.PCPAuthInfoSummary.OutNetHBPCAuthorizationInfo,
        umo_name: data.PCPAuthInfoSummary.UtilizationManagementOrganizationName,
        umo_phone: data.PCPAuthInfoSummary.UMOTelephone,
        facility_name: data.PCPAuthInfoSummary.CapitationFacilityName,
        pcp_address: data.PCPAuthInfoSummary.PCPAddress,
        pcp_city: data.PCPAuthInfoSummary.PCPCity,
        pcp_state: data.PCPAuthInfoSummary.PCPState,
        pcp_zipcode: data.PCPAuthInfoSummary.PCPZipCode,
        aid_code: data.PCPAuthInfoSummary.AIDCode,
        is_active: true,
        created_by: "admin",
        modified_by: "admin",
      };
    }

    // Step 4: Map HBPC OOP Summary
  let hbpcOopSummaryArray = Object.entries(data.HBPC_Deductible_OOP_Summary)
  .filter(([_, obj]) => obj !== null && obj.Value !== null) // filter out null values
  .map(([key, obj]) => ({
    elligiblity_details_id: info.id,
    summary_name: key,
    value: obj.Value,
    note: obj.Notes || null,
    is_active: true,
    created_by: "admin",
    modified_by: "admin",
  }));

    // Step 5: Map Specialist Office Summary
let specialistOfficeSummaryArray = Object.entries(data.SpecialistOfficeSummary)
  .filter(([_, obj]) => obj !== null) // filter out nulls only
  .map(([key, obj]) => {
    if (typeof obj === 'object' && obj.Value !== undefined) {
      // For entries like CoPayInNet, CoInsOutNet, etc.
      return {
        elligiblity_details_id: info.id,
        specalist_summary_name: key,
        value: obj.Value,
        note: obj.Notes || null,
        is_active: true,
        created_by: "admin",
        modified_by: "admin",
      };
    } else {
      // For entries like ServiceCoveredInNet: "YES"
      return {
        elligiblity_details_id: info.id,
        specalist_summary_name: key,
        value: obj,
        note: null,
        is_active: true,
        created_by: "admin",
        modified_by: "admin",
      };
    }
  });

    // Step 6: Map Primary Care Summary
let primaryCareSummaryArray = Object.entries(data.PrimaryCareSummary)
  .filter(([_, obj]) => obj !== null) // filter out nulls only
  .map(([key, obj]) => {
    if (typeof obj === 'object' && obj.Value !== undefined) {
      // For entries like CoPayInNet, CoInsOutNet, etc.
      return {
        elligiblity_details_id: info.id,
        primary_care_summary_name: key,
        value: obj.Value,
        note: obj.Notes || null,
        is_active: true,
        created_by: "admin",
        modified_by: "admin",
      };
    } else {
      // For entries like ServiceCoveredInNet: "YES"
      return {
        elligiblity_details_id: info.id,
        primary_care_summary_name: key,
        value: obj,
        note: null,
        is_active: true,
        created_by: "admin",
        modified_by: "admin",
      };
    }
  });



    // Step 7: Return all saved results
    return {
      demographic_info: demographicInfo,
      plan_coverage_info: PlanCoverageInfo,
      pcp_auth_info: pcpAuthInfo,
      hbpc_oop_summaries: hbpcOopSummaryArray,
      specialist_office_summaries: specialistOfficeSummaryArray,
      primary_care_summaries: primaryCareSummaryArray,
    };
  } catch (error) {
    logger.error("Error occured in mappers - setElligibilityInfo", error);
    throw error;
  }
};

module.exports = {
  mapOrganizationDetails,
  mapOrganizationAddress,
  mapContactDetails,
  orgmapservicesInfo,
  mapProviders,
  mapSystemIntegration,
  mapPayerContracts,
  mapComplianceConsent,
  mapOrgSignature,
  mapElligibilityDetails,
  checkElligibilityInfo,
  setElligibilityInfo
};

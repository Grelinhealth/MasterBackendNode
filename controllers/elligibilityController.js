const logger = require("../config/loggerApi.js");
const readXlsxFile = require("read-excel-file/node");
const jwtDecodeService = require("../services/jwtDecodeService");
const elligibilityService = require("../services/elligibilityService");
const { generateUniqueFilename } = require("../constant.js");

const extractData = async (req, res) => {
  try {
    const reqId = generateUniqueFilename();

    const parseXlsxFile = async (buffer) => {
      const rows = await readXlsxFile(buffer);
      const headers = rows[0];
      rows.shift();

      return rows.map((row) => {
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = row[index];
        });
        obj.file_name = req.file.originalname;
        obj.file_id = reqId;
        return obj;
      });
    };

    const parseCsvFile = async (buffer) => {
      const csv = buffer.toString('utf-8');
      const [headerLine, ...lines] = csv.split('\n').map(line => line.trim()).filter(Boolean);
      const headers = headerLine.split(',');

      return lines.map(line => {
        const values = line.split(',');
        const obj = {};
        headers.forEach((header, index) => {
          obj[header] = values[index];
        });
        obj.file_name = req.file.originalname;
        obj.file_id = reqId;
        return obj;
      });
    };

    let payrollDetailsArr = [];
    const { mimetype, buffer } = req.file;

    if (mimetype === 'text/csv') {
      payrollDetailsArr = await parseCsvFile(buffer);
    } else {
      payrollDetailsArr = await parseXlsxFile(buffer);
    }

    console.log(payrollDetailsArr);
    return payrollDetailsArr;
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Could not upload the file: " + req.file.originalname,
    });
  }
};
;

const uploadFile = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - uploadFile");
    let token = req.headers["authorization"];
    if (token && token.startsWith("Bearer ")) {
      token = token.slice(7); // removes "Bearer " (including the space)
    }
    let decodeValue = await jwtDecodeService.deocdeJwtToken(token);
    const file = req.file;
    if (!file) return res.status(400).json({ message: "No file uploaded" });
    const extract = await extractData(req, res);
    const result = await elligibilityService.uploadFile(extract, decodeValue, res);
    if (result) {
      return res.status(200).json({
        message: "File processed successfully",
        extractedText: result,
      });
    } else {
      return res.status(400).json({
        message: "File not processed successfully",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "Failed to extract text from file" });
  }
};

const getAllElligibilityDetails = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - getAllElligibilityDetails");
    const elligibilityDetails = await elligibilityService.getAllElligibilityDetails();
    if (elligibilityDetails) {
      return res.status(200).json(elligibilityDetails);
    } else {
      return res.status(400).json({
        message:"No elligibility details found",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "No elligibility details found" });
  }
};

const getDashboardCount = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - getDashboardCount");
    const elligibilityDetails = await elligibilityService.getDashboardCount();
    if (elligibilityDetails) {
      return res.status(200).json(elligibilityDetails);
    } else {
      return res.status(400).json({
        message:"No elligibility details found",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "No elligibility details found" });
  }
};

const createElligibilityDetails = async (req, res) => {
  try {
    logger.info("Enter in elligibilityController - createElligibilityDetails");
    console.log(req.body);
    const elligibilityDetails = await elligibilityService.uploadFile(req.body);
    if (elligibilityDetails) {
      return res.status(200).json(elligibilityDetails);
    } else {
      return res.status(400).json({
        message:"No elligibility details found",
      });
    }
  } catch (error) {
    console.error("Error extracting text:", error);
    res.status(500).json({ message: "No elligibility details found" });
  }
};

module.exports = {
  uploadFile,
  getAllElligibilityDetails,
  getDashboardCount,
  createElligibilityDetails
};

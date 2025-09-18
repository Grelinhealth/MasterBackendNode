const express = require("express");
const { authJwt } = require("../../middleware");
const router = express.Router();
const medicalFileController = require("../../controllers/medicalFileController");
const elligibilityController = require("../../controllers/elligibilityController");

router.post(
  "/upload",
  medicalFileController.upload.single("file"),
  elligibilityController.uploadFile
);


router.post(
  "/create",
  elligibilityController. createElligibilityDetails
);

router.get(
  "/getAll",
  elligibilityController.getAllElligibilityDetails
);

router.get(
  "/count",
  elligibilityController.getDashboardCount
);

module.exports = router;

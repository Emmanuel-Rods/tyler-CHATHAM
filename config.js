const base = "https://energov.chathamcounty.org/energov_prod"; // No trailing slash  , till self

const dateOffset = 1; // 1 = yesterday

// statuses that need to pulled using daily.js
const requiredStatuses = ["Complete", "Issued"];

// permit types
const requiredSecondaryData = [
  "Residential - New Single Family",
  "Residential - Addition",
  "Commercial - New",
];

//status that need be updated
const updateStatuses = ["Issued"];

// exports
module.exports = {
  base,
  dateOffset,
  requiredStatuses,
  requiredSecondaryData,
  updateStatuses,
};

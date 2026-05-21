const xlsx = require('xlsx');
const path = require('path');

let parsedData = {};

function initData() {
  // Use absolute path relative to this script
  const workbookPath = path.join(__dirname, '..', '..', 'data', 'intern_assignment_support_pack_dev_only_v3.xlsx');
  
  try {
    const workbook = xlsx.readFile(workbookPath, { cellDates: true });
    
    const extract = (sheetName) => {
      // Return empty array if sheet not found, else parse sheet to JSON
      return workbook.Sheets[sheetName] ? xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]) : [];
    };

    // Load data into memory dictionary
    parsedData = {
      developers: extract('Dim_Developers'),
      issues: extract('Fact_Jira_Issues'),
      prs: extract('Fact_Pull_Requests'),
      deployments: extract('Fact_CI_Deployments'),
      bugs: extract('Fact_Bug_Reports')
    };
    console.log("Data loaded successfully.");
  } catch (error) {
    console.error("Failed to load Excel data:", error.message);
  }
}

function getData() {
  return parsedData;
}

module.exports = { initData, getData };

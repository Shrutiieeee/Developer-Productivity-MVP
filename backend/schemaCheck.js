const xlsx = require('xlsx');
const path = require('path');

const workbookPath = path.join(__dirname, '..', 'data', 'intern_assignment_support_pack_dev_only_v3.xlsx');
try {
  const workbook = xlsx.readFile(workbookPath, { cellDates: true });
  const sheets = ['Dim_Developers', 'Fact_Jira_Issues', 'Fact_Pull_Requests', 'Fact_CI_Deployments', 'Fact_Bug_Reports'];
  const schema = {};
  
  sheets.forEach(sheetName => {
    const sheet = workbook.Sheets[sheetName];
    if (sheet) {
      const data = xlsx.utils.sheet_to_json(sheet, { header: 1 });
      schema[sheetName] = data.slice(0, 3); // top 3 rows (header + 2 rows)
    } else {
      schema[sheetName] = 'SHEET NOT FOUND';
    }
  });

  console.log(JSON.stringify(schema, null, 2));
} catch (error) {
  console.error("Error reading file:", error.message);
}

// ==========================================
// RESTAURANT TIME CLOCK - GOOGLE APP SCRIPT
// ==========================================

function doPost(e) {
  // Get the active spreadsheet and the first sheet
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // If the sheet is completely empty, let's create the header row automatically
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Employee Name", "Action"]);
    
    // Make the header bold and freeze the top row for easier reading
    sheet.getRange("A1:C1").setFontWeight("bold");
    sheet.setFrozenRows(1);
    
    // Auto-resize columns
    sheet.setColumnWidth(1, 150);
    sheet.setColumnWidth(2, 200);
    sheet.setColumnWidth(3, 150);
  }
  
  // 1. Get the current time exactly when the Google server receives the request.
  // This prevents employees from changing the clock on the tablet to cheat.
  var timestamp = new Date();
  
  // 2. Extract the data sent from the tablet HTML app
  var employee = e.parameter.employee;
  var action = e.parameter.action;
  
  // 3. Add a new row to the bottom of the spreadsheet
  sheet.appendRow([timestamp, employee, action]);
  
  // 4. Return a success message back to the tablet
  // Note: the tablet is using 'no-cors' so it won't actually read this exact text,
  // but it's good practice to send a valid 200 OK response.
  return ContentService
    .createTextOutput(JSON.stringify({"status": "success"}))
    .setMimeType(ContentService.MimeType.JSON);
}

// Optional: Handles standard GET requests if you visit the URL directly in a browser
function doGet(e) {
  return ContentService.createTextOutput("The Restaurant Time Clock backend is active and waiting for punches.");
}


/*
  HOW TO SET UP GOOGLE SHEETS TRACKING:

  This application can log each time the invitation is viewed to a Google Sheet.
  To enable this, you need to create a simple web service using Google Apps Script.

  **STEPS:**

  1. **Create a Google Sheet:**
     - Go to sheets.google.com and create a new spreadsheet.
     - Name it something like "Wedding Invitation Tracker".
     - You can add headers in the first row, e.g., "Timestamp" and "Event".

  2. **Create a Google Apps Script:**
     - In your Google Sheet, go to `Extensions` > `Apps Script`.
     - A new script editor will open. Delete any existing code in `Code.gs`.
     - Copy and paste the code below into the `Code.gs` file.

  3. **Configure the Script:**
     - Find your Spreadsheet ID. It's the long string in the URL of your sheet:
       `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit`
     - Replace `'YOUR_SPREADSHEET_ID_HERE'` in the script with your actual ID.

  4. **Deploy the Script as a Web App:**
     - Click the `Deploy` button at the top right.
     - Select `New deployment`.
     - For `Select type`, choose `Web app`.
     - In the configuration:
       - **Description:** "Wedding Invitation Tracker"
       - **Execute as:** "Me"
       - **Who has access:** "Anyone" (This is important so the script can be called from the web).
     - Click `Deploy`.

  5. **Authorize the Script:**
     - Google will ask you to authorize the script's permissions to access your spreadsheets.
     - Follow the prompts. You might see a "Google hasn't verified this app" warning. Click `Advanced` and then `Go to (your script name)`.

  6. **Get the Web App URL:**
     - After deploying, a URL will be provided. Copy this `Web app URL`.

  7. **Update the Code Below:**
     - Paste the copied Web app URL into the `GOOGLE_SHEET_WEB_APP_URL` constant below, replacing the placeholder.

  --- SCRIPT CODE FOR Code.gs ---

  function doPost(e) {
    try {
      // Replace with your actual Spreadsheet ID and Sheet Name
      var sheet = SpreadsheetApp.openById("YOUR_SPREADSHEET_ID_HERE").getSheetByName("Sheet1");

      // Get the current timestamp
      var timestamp = new Date();
      
      // Append a new row with the timestamp and a static event message
      sheet.appendRow([timestamp, "Envelope Opened"]);
      
      // Return a success response
      return ContentService
        .createTextOutput(JSON.stringify({ "result": "success" }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (error) {
      // Return an error response if something goes wrong
      return ContentService
        .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }

*/

// IMPORTANT: Replace this placeholder with your actual Google Apps Script Web App URL.
const GOOGLE_SHEET_WEB_APP_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

export const trackView = async (): Promise<void> => {
  if (GOOGLE_SHEET_WEB_APP_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
    console.warn(
      'Google Sheets tracking is not configured. Please follow the instructions in services/trackingService.ts to set it up.'
    );
    return;
  }

  try {
    // We use 'POST' as defined in the Apps Script (doPost function).
    // 'no-cors' mode is used because Apps Script web apps often have CORS restrictions
    // for simple POST requests. We don't need to read the response, just send the data.
    await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'application/json',
      },
      // The body can be empty as the Apps Script just logs a static message upon being hit.
      body: JSON.stringify({ timestamp: new Date().toISOString(), event: 'envelopeOpened' }),
    });
    console.log('View tracking signal sent to Google Sheet.');
  } catch (error) {
    console.error('Error sending tracking signal:', error);
  }
};

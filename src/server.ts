const app = require("./app");
const config = require("./config/config");
const database = require("./database/database");

(async () => {
  console.log("This is a test.");
  try {
    await database(); // This database connection failed, but the app didn't error. Instead, the server started. I need better error handling. If the database can't connect, stop the app. Or at the very least, handle the error correctly.
    app.listen(config.port, () => {
      console.log(`App is listening on port ${config.port}.`);
    });
  } catch (error) {
    // The following doesn't work: catch (error: Error)
    console.error("Failed to start server:", error);
    process.exit(1);
  }
})();

// Note: I'm gitignoring the built folder for the time being.

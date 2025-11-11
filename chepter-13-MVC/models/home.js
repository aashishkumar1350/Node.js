const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");
const homeDataPath = path.join(rootDir, "data", "homes.json");

let registeredHome = []; // moved outside to avoid ReferenceError

module.exports = class Home {
  constructor(houseName, price, location) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
  }

  save() {
    // First, fetch old data safely
    fs.readFile(homeDataPath, "utf-8", (err, data) => {
      let homes = [];

      if (!err && data) {
        try {
          homes = JSON.parse(data);
        } catch (parseErr) {
          console.error("Invalid JSON, resetting homes.json:", parseErr);
        }
      }

      homes.push(this);

      fs.writeFile(homeDataPath, JSON.stringify(homes, null, 2), (error) => {
        if (error) {
          console.error("Error writing file:", error);
        } else {
          console.log("✅ Home saved successfully!");
        }
      });
    });
  }

  static fetchAll(callback) {
    fs.readFile(homeDataPath, "utf-8", (err, data) => {
      if (err) {
        console.error("Error reading homes.json:", err);
        return callback([]);
      }

      if (!data) {
        // file is empty
        return callback([]);
      }

      try {
        const parsedData = JSON.parse(data);
        callback(parsedData);
      } catch (e) {
        console.error("Error parsing JSON:", e);
        callback([]); // return empty list instead of crashing
      }
    });
  }
};

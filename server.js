
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const session = require("express-session");

const DIRECTORY = path.join(__dirname, "data");
const RECORDS = path.join(DIRECTORY, "record.json");
const EVENTS = path.join(DIRECTORY, "events.json");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

fs.mkdirSync(DIRECTORY, { recursive: true });

app.use(express.static(path.join(__dirname, "public")));




function fetchRecord() {
  try {
    return JSON.parse(fs.readFileSync(RECORDS, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}
function fetchEvent() {
  try {
    return JSON.parse(fs.readFileSync(EVENTS, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

let records = fetchRecord();
let events = fetchEvent();

let eventCount = events.events.length

function putRecord() {
  const temporaryFile = `${RECORDS}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(records, null, 2));
  fs.renameSync(temporaryFile, USERS_FILE);
}

app.post("/api/response", (req) => {
  const response = typeof req.body.response == "string" ? req.body.response.trim() : "";
});

app.get("/api/asdf", (req, res) => {
  res.json({ message: "Hello" });
});

app.listen(PORT, () => {
  console.log(`Server started at ${PORT}`);
});
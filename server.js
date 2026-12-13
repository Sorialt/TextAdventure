
const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const session = require("express-session");

const DIRECTORY = path.join(__dirname, "data");
const RECORDS = path.join(DIRECTORY, "record.json");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

fs.mkdirSync(DATA_DIRECTORY, { recursive: true });
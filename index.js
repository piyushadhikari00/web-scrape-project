const fs = require("fs");
const axios = require("axios");
const cheerio = require("cheerio");
const yargs = require("yargs/yargs");


const { hideBin } = require("yargs/helpers");


const argv = yargs(hideBin(process.argv))
  .option("url", {
    alias: "u",
    describe: "URL to scrape",
    demandOption: true,
    type: "string",
  })
  .option("selector", {
    alias: "s",
    describe: "CSS selector",
    demandOption: true,
    type: "string",
  })
  .option("output", {
    alias: "o",
    describe: "Output file",
    default: "output.txt",
    type: "string",
  })
  .help()
  .parse();

// ---------------- MAIN FUNCTION ----------------
async function scrapeWebsite(url, selector, outputFile) {
  try {
    console.log("🚀 CLI started");

    const response = await axios.get(url);
    const $ = cheerio.load(response.data);

    const text = $(selector).text().trim();

    if (!text) {
      console.log("⚠️ No content found for selector");
      return;
    }

    fs.writeFileSync(outputFile, text, "utf-8");
    console.log(`✅ Scraped content saved to ${outputFile}`);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

// ---------------- EXECUTE ----------------
scrapeWebsite(argv.url, argv.selector, argv.output);

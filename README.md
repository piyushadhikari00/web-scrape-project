Web Scrape CLI (Node.js)

A simple Node.js CLI application that extracts text from a webpage using a CSS selector and saves the result to a file.

Features

Accepts URL and CSS selector as command-line arguments

Fetches live web content

Parses HTML and extracts required text

Saves output to a file

Fully automated (no browser needed)

Tech Stack

Node.js

axios

cheerio

yargs

fs

Usage
node index.js --url https://example.com --selector h1


Optional output file:

node index.js --url https://example.com --selector h1 --output result.txt

Output

Extracted text is saved in output.txt (or specified file)

Status messages shown in terminal

Use Cases

News and content scraping

Job listing monitoring

Price tracking

Backend automation tasks

Author

Piyush Adhikari

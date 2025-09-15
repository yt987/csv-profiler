CSV Profiler is a local-first web app that helps you understand a dataset quickly. Drop a CSV file in the browser, explore the structure and key statistics, and export a clean PDF report. Everything runs on your device — no uploads, no accounts.

**Live site:** https://yt987.github.io/csv-profiler/

## Overview
CSV Profiler is for the first look at a dataset. It shows you what columns are present, how complete they are, how numbers are distributed, and what categories are common. It includes a correlation heatmap for numeric columns and a scrollable preview of the rows. You can also export a polished PDF profile.

## Features
- Drag and drop or select a CSV with a header row
- Row and column counts with missing and distinct values
- Inferred column types (numeric, categorical, date, boolean, text)
- Numeric summaries with histograms (min, mean, median, max, standard deviation)
- Top categories for non-numeric columns
- Correlation heatmap for numeric columns
- Data preview of the first rows
- Export Report button for a print-ready PDF
- All processing happens locally in your browser

## Setup
git clone https://github.com/yt987/csv-profiler.git
cd csv-profiler
npm install
npm run dev

## Build
npm run build
npm run preview

## Technologies
React  
TypeScript  
Vite  
Papa Parse  
SVG charts  
print-focused CSS  

## License
MIT

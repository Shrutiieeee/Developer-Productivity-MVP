# Developer Productivity MVP Documentation

## 1. Folder Setup & Installation Instructions
The project is split into three main directories inside your root `Developer Productivity MVP` folder:
- `/backend`: Node.js + Express server for data parsing and API endpoints. 
- `/frontend`: Vite + React web application.
- `/data`: Contains the Excel workbook `intern_assignment_support_pack_dev_only_v3.xlsx`.

### Commands to install dependencies
To set everything up for the very first time, you need to install NPM modules for both ends.
**Backend:**
```bash
cd backend
npm install
```
**Frontend:**
```bash
cd frontend
npm install
```

## 2. Steps to Run Project
Once dependencies are installed, you need to run both servers concurrently in separate terminal windows.

**Run Backend:**
```bash
cd backend
node server.js
```
The backend API will run on `http://localhost:3001`

**Run Frontend:**
```bash
cd frontend
npm run dev
```
The frontend will be accessible at `http://localhost:5173`. Open this in your browser to view the Dashboard!

## 3. Simple Explanation of Architecture
This MVP uses a **Client-Server Architecture**. 
- **The Data Layer** is treated as a read-only, in-memory database. The backend parses the Excel workbook on startup using the `xlsx` library, storing the row data in efficient memory dictionaries.
- **The Backend Layer (Express.js)** exposes standardized REST APIs (`/developers`, `/metrics/:id`, `/insights/:id`). It handles the complex business logic (e.g., grouping facts by the most recent active month, calculating averages for lead & cycle time, deriving conditional insight constraints).
- **The Frontend Layer (React.js)** behaves as a dumb view layer. It consumes the REST APIs and handles data visualization leveraging CSS-variable-based theming, flex grids, and `lucide-react` icons to create a glassy, modern, premium UI.

## 4. Design Decisions & Tradeoffs
- **In-Memory Data Parsing**: Instead of implementing a real SQLite or PostgreSQL database, parsing Excel directly into memory guarantees that the MVP starts instantly with exactly the provided assignment constraints. **Tradeoff**: Does not scale for millions of data rows, but works flawlessly for a targeted MVP dataset.
- **Most Recent Active Month Filtering**: The instructions ask for "in month" metrics for Bug Rate, PR Throughput, and Deployment Frequency. Instead of implementing a complex date picker for the MVP, the backend automatically finds the *latest active month* for the selected developer and filters data for that period. This ensures the dashboard always shows the "current pulse". 
- **Stateless Frontend Insights**: The exact logic constraints (e.g., `Lead Time > 7`) are evaluated on the backend within `insightsService.js`. The Frontend simply renders whatever text the backend passes. **Tradeoff**: Increases backend computational load slightly but keeps business logic securely managed in a single API source of truth, rather than bleeding into UI logic.

## 5. Metric Calculations (Why they exist)
*(You will see these commented out directly in `metricsService.js` in the source code as well)*
1. **Lead Time (for changes)**: Averages the time from PR opened to successful CI deployment. **Why**: Exists to measure the velocity and agility of a development pipeline.
2. **Cycle Time**: measures the time from Jira issue "In Progress" to "Done". **Why**: Exists to identify if tasks are too large or if developers are getting blocked mid-task.
3. **Bug Rate**: Calculates the ratio of completed issues that resulted in escaped production bugs. **Why**: Exists to balance sheer codebase velocity (throughput) against actual code quality.
4. **Deployment Frequency**: Counts successful CI pushes to prod. **Why**: Exists to track continuous delivery health (a core DORA metric).
5. **PR Throughput**: Amount of code chunks integrated. **Why**: Exists to measure raw volume of completed work bits.

## 6. Possible Future Improvements
- **Manager View**: A roll-up dashboard showing aggregate metrics for an entire team (e.g., "Payments API" average) rather than just individuals.
- **Historical Trend Charts**: Integrating a graphing library (like Recharts) to plot Lead Time or Bug Rate month-over-month.
- **AI-based Recommendations**: Passing the calculated metric anomalies to an LLM to generate highly contextual tips (rather than static, rule-based text snippets).

---

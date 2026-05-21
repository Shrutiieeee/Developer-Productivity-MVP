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

# Interview Preparation: 10 Likely Questions & Answers

**Q1: Why did you choose React and Express for this MVP?**
**A**: React allows for highly reusable, encapsulated UI components (like the Metric Cards) and seamless state management when changing developers. Express provides a lightweight, unopinionated routing structure that made it easy to quickly stand up REST APIs for the Excel data parser.

**Q2: How did you calculate the "Bug Rate" metric?**
**A**: The requirements define Bug Rate as escaped production bugs found in a month divided by completed issues in that month. I filtered `Fact_Bug_Reports` for `escaped_to_prod='Yes'` and `Fact_Jira_Issues` for `status='Done'` for the specific developer's most recent active month, then converted the ratio into a percentage.

**Q3: How are you handling data ingestion from the Excel file?**
**A**: I used the `xlsx` NPM package on the Express backend. On server startup, `dataParser.js` synchronously reads the specific fact/dim sheets (`Dim_Developers`, etc.) and converts them into JS object arrays inside memory. The endpoints then query these arrays.

**Q4: How did you implement the "Insights" feature?**
**A**: I created an `insightsService.js` on the backend. This file passes the final computed metrics object through a series of conditional `if-else` blocks tailored exactly to the assignment rules (e.g., if leadTime > 7, push a specific action array). The frontend simply renders the payload.

**Q5: What was the biggest challenge or tradeoff in this MVP?**
**A**: Handling the "in month" requirement. In a full scale app, I would build a date-picker. For the MVP, I traded front-end complexity for smart backend logic: the API automatically scans the active dataset, identifies the *latest active month* for the specific developer, and calculates the rates exclusively for that period.

**Q6: Walk me through what happens when a user selects a developer from the dropdown.**
**A**: Selecting a dev updates the `selectedDev` React state. An `useEffect` hook triggers, firing two concurrent asynchronous Axios requests to `/metrics/:id` and `/insights/:id`. Meanwhile, React renders a CSS loading spinner. When the promises resolve, the React state is updated with the JSON payloads, the spinner unmounts, and the cards mount.

**Q7: How did you handle errors or empty states?**
**A**: I implemented conditional declarative UI logic in `App.jsx`. If the Axios request catches an error (e.g., backend is offline), an `error` state string is set, showing a standard "Something went wrong" block. If no developer is selected, a fallback "Empty State" component is shown.

**Q8: If you had more time, how would you improve the data layer?**
**A**: Instead of an in-memory dictionary acting as a DB, I would use a PostgreSQL database. I would write a one-time seeder script to populate relational tables natively. This would optimize scaling constraints and allow for powerful SQL aggregations instead of using repetitive JavaScript `.filter()` functions on huge arrays.

**Q9: There is a 'Cycle Time' and a 'Lead Time'. Aren't they the same?**
**A**: No. Cycle time measures pure "hands-on-keyboard" execution and review time (Issue In-Progress to Done). Lead time measures the broader systemic delivery time extending further down the CI pipeline (PR opened to successful production deployment). 

**Q10: Explain your CSS architecture for the dashboard.**
**A**: I avoided heavy UI component libraries to keep the MVP performant but beautiful. I used standard CSS custom variables injected into `index.css` for a reliable dark-mode color palette, utilized CSS Grid for responsive wrapping of metric cards, and layered semi-transparent `.glass-panel` background colors over a complex radial background to achieve a modern premium "Glassmorphism" effect.

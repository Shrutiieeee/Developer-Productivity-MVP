const express = require('express');
const cors = require('cors');
const { initData, getData } = require('./src/dataParser');
const { getMetricsForDeveloper } = require('./src/metricsService');
const { generateInsights } = require('./src/insightsService');

const app = express();
app.use(cors());

// Pre-load Excel data on server start to act as our in-memory DB for MVP
initData();

// API endpoint to fetch list of developers
app.get('/developers', (req, res) => {
    const data = getData();
    res.json(data.developers || []);
});

// API endpoint to fetch metrics for a specific developer
app.get('/metrics/:developerId', (req, res) => {
    const { developerId } = req.params;
    try {
        const metrics = getMetricsForDeveloper(developerId);
        res.json(metrics);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to calculate metrics" });
    }
});

// API endpoint to fetch insights interpreted from metrics
app.get('/insights/:developerId', (req, res) => {
    const { developerId } = req.params;
    try {
        const metrics = getMetricsForDeveloper(developerId);
        const insights = generateInsights(metrics);
        res.json(insights);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Failed to generate insights" });
    }
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});

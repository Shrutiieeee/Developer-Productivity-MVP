/**
 * Generates an interpretation and action plan based on metric thresholds.
 * These follow the direct rules defined in the assignment specifications.
 */
function generateInsights(metrics) {
    const insights = [];

    // Lead Time Rule
    if (metrics.leadTime > 7) {
        insights.push({
            metric: "Lead Time",
            value: metrics.leadTime + " days",
            interpretation: "Development changes are taking longer than expected.",
            reason: "PR review process may be slow or tasks may be too large.",
            actions: ["Break tasks into smaller PRs", "Review PRs more frequently"]
        });
    } else if (metrics.leadTime > 0) {
        insights.push({
            metric: "Lead Time",
            value: metrics.leadTime + " days",
            interpretation: "Lead time is within healthy limits.",
            reason: "Efficient PR reviews and CI pipeline.",
            actions: ["Maintain current review cadence"]
        });
    }

    // Bug Rate Rule
    if (metrics.bugRate > 15) {
        insights.push({
            metric: "Bug Rate",
            value: metrics.bugRate + "%",
            interpretation: "Quality issues detected.",
            reason: "Testing gaps or rushed deployments.",
            actions: ["Add more testing", "Improve review process"]
        });
    } else if (metrics.bugRate > 0) {
        insights.push({
            metric: "Bug Rate",
            value: metrics.bugRate + "%",
            interpretation: "Low bug rate indicates stable code.",
            reason: "Sufficient testing and careful implementation.",
            actions: ["Continue current QA practices"]
        });
    }

    // Deployment Frequency Rule
    if (metrics.deploymentFrequency < 4) {
        insights.push({
            metric: "Deployment Frequency",
            value: metrics.deploymentFrequency + " deploys",
            interpretation: "Release frequency appears low.",
            reason: "Large batch sizes or manual deployment steps.",
            actions: ["Increase deployment cadence", "Automate deployment process"]
        });
    } else {
        insights.push({
            metric: "Deployment Frequency",
            value: metrics.deploymentFrequency + " deploys",
            interpretation: "Frequent agile deployments.",
            reason: "Healthy continuous delivery pipeline.",
            actions: ["Keep operations automated"]
        });
    }

    // PR Throughput Rule
    if (metrics.prThroughput < 3) {
        insights.push({
            metric: "PR Throughput",
            value: metrics.prThroughput + " PRs",
            interpretation: "Work delivery may be slowing down.",
            reason: "Context switching or overly complex tasks.",
            actions: ["Reduce bottlenecks", "Improve collaboration"]
        });
    } else {
        insights.push({
            metric: "PR Throughput",
            value: metrics.prThroughput + " PRs",
            interpretation: "High PR throughput.",
            reason: "Effective collaboration and continuous integration.",
            actions: ["Ensure PR quality remains high"]
        });
    }
    
    // Cycle Time (Bonus)
    if (metrics.cycleTime > 5) {
        insights.push({
            metric: "Cycle Time",
            value: metrics.cycleTime + " days",
            interpretation: "Tasks are spending an unusual amount of time in progress.",
            reason: "Blocked work or hidden complexity.",
            actions: ["Remove blockers", "Clarify requirements"]
        });
    }

    return insights;
}

module.exports = { generateInsights };

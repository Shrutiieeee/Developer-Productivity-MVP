const { getData } = require('./dataParser');

/**
 * Calculates metrics for a specific developer based on loaded Excel data.
 * Requirements ask for Lead Time, Cycle Time, Bug Rate, Deployment Freq, and PR Throughput
 * based on specific definitions, usually bounded by a 'month'. 
 */
function getMetricsForDeveloper(developerId) {
    const data = getData();
    
    // 1. Filter out facts specifically for this developer
    const devIssues = data.issues.filter(i => i.developer_id === developerId);
    const devPRs = data.prs.filter(p => p.developer_id === developerId);
    const devDeployments = data.deployments.filter(d => d.developer_id === developerId && d.status === 'success');
    const devBugs = data.bugs.filter(b => b.developer_id === developerId && b.escaped_to_prod === 'Yes');

    // To compute 'per month' metrics, find the latest active month for this developer
    // to give them the most relevant current snapshot.
    let activeMonths = new Set([
        ...devIssues.map(i => i.month_done).filter(Boolean),
        ...devDeployments.map(d => d.month_deployed).filter(Boolean)
    ]);
    const months = Array.from(activeMonths).sort();
    const latestMonth = months.length > 0 ? months[months.length - 1] : null;

    let leadTime = 0, cycleTime = 0, bugRate = 0, deployFreq = 0, prThroughput = 0;

    // Cycle Time: Average time from in_progress to done (days). 
    // Calculated natively in Fact_Jira_Issues as cycle_time_days.
    const doneIssues = devIssues.filter(i => i.status === 'Done');
    if (doneIssues.length > 0) {
        cycleTime = doneIssues.reduce((sum, i) => sum + (Number(i.cycle_time_days) || 0), 0) / doneIssues.length;
    }

    // Lead Time: Average time from PR opened to successful production deployment (days).
    // Fact_CI_Deployments provides lead_time_days natively.
    if (devDeployments.length > 0) {
        leadTime = devDeployments.reduce((sum, d) => sum + (Number(d.lead_time_days) || 0), 0) / devDeployments.length;
    }

    // 'In Month' metrics: we restrict calculation to the `latestMonth` 
    // to represent the developer's most recent productivity pulse.
    const monthIssues = doneIssues.filter(i => i.month_done === latestMonth);
    const monthBugs = devBugs.filter(b => b.month_found === latestMonth);
    const monthDeployments = devDeployments.filter(d => d.month_deployed === latestMonth);
    const monthPRs = devPRs.filter(p => p.status === 'merged' && p.month_merged === latestMonth);

    // Bug Rate: Escaped production bugs in month / completed issues in month
    if (monthIssues.length > 0) {
        bugRate = (monthBugs.length / monthIssues.length) * 100; // Stored as percentage
    }
    
    // Deployment Frequency: Count of deployments in month
    deployFreq = monthDeployments.length;
    
    // PR Throughput: Count of merged PRs in month
    prThroughput = monthPRs.length;

    return {
        leadTime: parseFloat(leadTime.toFixed(1)),
        cycleTime: parseFloat(cycleTime.toFixed(1)),
        bugRate: parseFloat(bugRate.toFixed(1)),
        deploymentFrequency: deployFreq,
        prThroughput: prThroughput,
        latestMonth: latestMonth
    };
}

module.exports = { getMetricsForDeveloper };

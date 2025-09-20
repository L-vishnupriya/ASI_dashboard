// ASI Manufacturing Analysis - Interactive Dashboard
// Data extracted from the Python analysis

// Global variables
let currentSection = 0;
const totalSections = 6;
let charts = {};

// Data from the Python analysis
const asiData = {
    historical: {
        years: ['2021-22', '2022-23', '2023-24'],
        factories: [249987, 253334, 260061],
        nva: [17483246600, 18804111300, 21031433500],
        workers: [13609931, 14616971, 15519957],
        nvaPerFactory: [69933, 74234, 80880],
        nvaPerWorker: [1284, 1286, 1355]
    },
    
    states: [
        { name: 'Maharashtra', factories: 26539, nva: 3414598, workers: 1849633, nvaPerFactory: 128.6, nvaPerWorker: 1.85 },
        { name: 'Gujarat', factories: 33311, nva: 2909930, workers: 1978830, nvaPerFactory: 87.4, nvaPerWorker: 1.47 },
        { name: 'Tamil Nadu', factories: 40121, nva: 2139565, workers: 2475675, nvaPerFactory: 53.3, nvaPerWorker: 0.86 },
        { name: 'Karnataka', factories: 14984, nva: 1615927, workers: 968922, nvaPerFactory: 107.8, nvaPerWorker: 1.67 },
        { name: 'Uttar Pradesh', factories: 22141, nva: 1457778, workers: 1280760, nvaPerFactory: 65.8, nvaPerWorker: 1.14 },
        { name: 'Haryana', factories: 10389, nva: 1355702, workers: 946914, nvaPerFactory: 130.5, nvaPerWorker: 1.43 },
        { name: 'Rajasthan', factories: 10868, nva: 876745, workers: 596600, nvaPerFactory: 80.6, nvaPerWorker: 1.47 },
        { name: 'Andhra Pradesh', factories: 16011, nva: 800708, workers: 635844, nvaPerFactory: 50.0, nvaPerWorker: 1.26 },
        { name: 'Telangana', factories: 13446, nva: 711842, workers: 772749, nvaPerFactory: 52.9, nvaPerWorker: 0.92 },
        { name: 'West Bengal', factories: 10107, nva: 668039, workers: 608746, nvaPerFactory: 66.1, nvaPerWorker: 1.10 }
    ],
    
    industries: [
        { name: 'BASIC METALS', factories: 12817, nva: 2341551, workers: 1242968, nvaPerWorker: 18.8 },
        { name: 'MOTOR VEHICLES', factories: 6618, nva: 1897027, workers: 1109398, nvaPerWorker: 17.1 },
        { name: 'CHEMICALS', factories: 14387, nva: 1845021, workers: 851378, nvaPerWorker: 21.7 },
        { name: 'PHARMACEUTICALS', factories: 5756, nva: 1607715, workers: 624563, nvaPerWorker: 25.7 },
        { name: 'MACHINERY', factories: 14393, nva: 1546827, workers: 913840, nvaPerWorker: 16.9 },
        { name: 'FOOD PRODUCTS', factories: 41596, nva: 1535776, workers: 1681312, nvaPerWorker: 9.1 },
        { name: 'PETROLEUM', factories: 1857, nva: 1277993, workers: 133677, nvaPerWorker: 95.6 },
        { name: 'ELECTRICAL', factories: 8100, nva: 1057609, workers: 672359, nvaPerWorker: 15.7 },
        { name: 'TEXTILES', factories: 18352, nva: 796657, workers: 1452833, nvaPerWorker: 5.5 },
        { name: 'RUBBER & PLASTICS', factories: 15907, nva: 865741, workers: 836300, nvaPerWorker: 10.4 }
    ]
};

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    createAllCharts();
});

function initializeDashboard() {
    updateProgress();
    updateStepIndicators();
    showSection(0);
}

function setupEventListeners() {
    // Step indicator clicks
    document.querySelectorAll('.step').forEach((step, index) => {
        step.addEventListener('click', () => {
            if (index <= currentSection || index === 0) {
                showSection(index);
            }
        });
    });
}

function showSection(sectionIndex) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show current section
    document.getElementById(`section-${sectionIndex}`).classList.add('active');
    
    currentSection = sectionIndex;
    updateProgress();
    updateStepIndicators();
    updateNavigationButtons();
    
    // Load chart data for current section
    loadSectionData(sectionIndex);
}

function updateProgress() {
    const progress = (currentSection / (totalSections - 1)) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
}

function updateStepIndicators() {
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index === currentSection) {
            step.classList.add('active');
        } else if (index < currentSection) {
            step.classList.add('completed');
        }
    });
}

function updateNavigationButtons() {
    const prevButtons = document.querySelectorAll('.btn-secondary');
    const nextButtons = document.querySelectorAll('.btn-primary');
    
    prevButtons.forEach(btn => {
        btn.disabled = currentSection === 0;
    });
    
    nextButtons.forEach(btn => {
        if (currentSection === totalSections - 1) {
            btn.innerHTML = '<i class="fas fa-redo"></i> Restart Analysis';
            btn.onclick = restartAnalysis;
        } else {
            btn.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
            btn.onclick = nextSection;
        }
    });
}

function nextSection() {
    if (currentSection < totalSections - 1) {
        showSection(currentSection + 1);
    }
}

function prevSection() {
    if (currentSection > 0) {
        showSection(currentSection - 1);
    }
}

function restartAnalysis() {
    showSection(0);
}

function loadSectionData(sectionIndex) {
    switch(sectionIndex) {
        case 0:
            createOverviewChart();
            break;
        case 1:
            createTNChart();
            break;
        case 2:
            createTrendChart();
            break;
        case 3:
            createIndustryChart();
            break;
        case 4:
            createStateChart();
            break;
        case 5:
            createSummaryChart();
            break;
    }
}

function createAllCharts() {
    // Initialize all charts
    createOverviewChart();
    createTNChart();
    createTrendChart();
    createIndustryChart();
    createStateChart();
    createSummaryChart();
}

function createOverviewChart() {
    const ctx = document.getElementById('overviewChart');
    if (!ctx) return;
    
    if (charts.overview) {
        charts.overview.destroy();
    }
    
    charts.overview = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: asiData.historical.years,
            datasets: [{
                label: 'Total Factories (000s)',
                data: asiData.historical.factories.map(x => x / 1000),
                backgroundColor: 'rgba(52, 152, 219, 0.8)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 2,
                yAxisID: 'y'
            }, {
                label: 'NVA per Factory (Rs. Crores)',
                data: asiData.historical.nvaPerFactory.map(x => x / 100000),
                backgroundColor: 'rgba(46, 204, 113, 0.8)',
                borderColor: 'rgba(46, 204, 113, 1)',
                borderWidth: 2,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Manufacturing Growth Overview (2021-2024)',
                    font: { size: 16, weight: 'bold' }
                },
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Factories (000s)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'NVA per Factory (Rs. Crores)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

function createTNChart() {
    const ctx = document.getElementById('tnChart');
    if (!ctx) return;
    
    if (charts.tn) {
        charts.tn.destroy();
    }
    
    const topStates = asiData.states.slice(0, 6);
    const tnIndex = topStates.findIndex(state => state.name === 'Tamil Nadu');
    
    const colors = topStates.map((state, index) => 
        index === tnIndex ? 'rgba(255, 165, 0, 0.8)' : 'rgba(52, 152, 219, 0.8)'
    );
    
    charts.tn = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topStates.map(s => s.name),
            datasets: [{
                label: 'NVA per Factory (Rs. Crores)',
                data: topStates.map(s => s.nvaPerFactory),
                backgroundColor: colors,
                borderColor: colors.map(c => c.replace('0.8', '1')),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Q1: Are Tamil Nadu factories highly productive?',
                    font: { size: 16, weight: 'bold' }
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'NVA per Factory (Rs. Crores)'
                    }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const state = topStates[index];
                    alert(`${state.name}\nFactories: ${state.factories.toLocaleString()}\nNVA per Factory: ₹${state.nvaPerFactory.toFixed(1)} Cr\nWorkers: ${state.workers.toLocaleString()}`);
                }
            }
        }
    });
}

function updateTNChart() {
    const metric = document.getElementById('tnMetricSelect').value;
    const topStates = asiData.states.slice(0, 6);
    const tnIndex = topStates.findIndex(state => state.name === 'Tamil Nadu');
    
    let data, label, colors;
    
    switch(metric) {
        case 'factories':
            data = topStates.map(s => s.factories);
            label = 'Number of Factories';
            break;
        case 'productivity':
            data = topStates.map(s => s.nvaPerFactory);
            label = 'NVA per Factory (Rs. Crores)';
            break;
        case 'workers':
            data = topStates.map(s => s.workers / s.factories);
            label = 'Workers per Factory';
            break;
    }
    
    colors = topStates.map((state, index) => 
        index === tnIndex ? 'rgba(255, 165, 0, 0.8)' : 'rgba(52, 152, 219, 0.8)'
    );
    
    charts.tn.data.datasets[0].data = data;
    charts.tn.data.datasets[0].label = label;
    charts.tn.data.datasets[0].backgroundColor = colors;
    charts.tn.data.datasets[0].borderColor = colors.map(c => c.replace('0.8', '1'));
    charts.tn.options.scales.y.title.text = label;
    charts.tn.update();
}

function createTrendChart() {
    const ctx = document.getElementById('trendChart');
    if (!ctx) return;
    
    if (charts.trend) {
        charts.trend.destroy();
    }
    
    charts.trend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: asiData.historical.years,
            datasets: [{
                label: 'NVA per Factory (Rs. Crores)',
                data: asiData.historical.nvaPerFactory.map(x => x / 100000),
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }, {
                label: 'NVA per Worker (Rs. Lakhs)',
                data: asiData.historical.nvaPerWorker.map(x => x / 100000),
                borderColor: 'rgba(46, 204, 113, 1)',
                backgroundColor: 'rgba(46, 204, 113, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Q2: How has productivity changed recently?',
                    font: { size: 16, weight: 'bold' }
                },
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Value (Rs. Crores/Lakhs)'
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

function updateTrendChart() {
    const period = document.getElementById('trendPeriodSelect').value;
    let data;
    
    if (period === 'recent') {
        data = {
            labels: asiData.historical.years.slice(1),
            datasets: [{
                label: 'NVA per Factory (Rs. Crores)',
                data: asiData.historical.nvaPerFactory.slice(1).map(x => x / 100000),
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        };
    } else {
        data = {
            labels: asiData.historical.years,
            datasets: [{
                label: 'NVA per Factory (Rs. Crores)',
                data: asiData.historical.nvaPerFactory.map(x => x / 100000),
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        };
    }
    
    charts.trend.data = data;
    charts.trend.update();
}

function createIndustryChart() {
    const ctx = document.getElementById('industryChart');
    if (!ctx) return;
    
    if (charts.industry) {
        charts.industry.destroy();
    }
    
    const topIndustries = asiData.industries.slice(0, 8);
    
    charts.industry = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topIndustries.map(i => i.name.split(' ')[0]),
            datasets: [{
                label: 'NVA per Worker (Rs. Lakhs)',
                data: topIndustries.map(i => i.nvaPerWorker),
                backgroundColor: 'rgba(155, 89, 182, 0.8)',
                borderColor: 'rgba(155, 89, 182, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Q3: Which industries are most productive?',
                    font: { size: 16, weight: 'bold' }
                },
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'NVA per Worker (Rs. Lakhs)'
                    }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const industry = topIndustries[index];
                    alert(`${industry.name}\nFactories: ${industry.factories.toLocaleString()}\nWorkers: ${industry.workers.toLocaleString()}\nNVA per Worker: ₹${industry.nvaPerWorker.toFixed(1)} Lakhs`);
                }
            }
        }
    });
}

function updateIndustryTable() {
    const sortBy = document.getElementById('industrySortSelect').value;
    const limit = parseInt(document.getElementById('industryLimitSelect').value);
    
    let sortedIndustries = [...asiData.industries];
    
    switch(sortBy) {
        case 'nva_per_worker':
            sortedIndustries.sort((a, b) => b.nvaPerWorker - a.nvaPerWorker);
            break;
        case 'factories':
            sortedIndustries.sort((a, b) => b.factories - a.factories);
            break;
        case 'workers':
            sortedIndustries.sort((a, b) => b.workers - a.workers);
            break;
        case 'nva':
            sortedIndustries.sort((a, b) => b.nva - a.nva);
            break;
    }
    
    const topIndustries = sortedIndustries.slice(0, limit);
    
    charts.industry.data.labels = topIndustries.map(i => i.name.split(' ')[0]);
    charts.industry.data.datasets[0].data = topIndustries.map(i => i.nvaPerWorker);
    charts.industry.update();
}

function createStateChart() {
    const ctx = document.getElementById('stateChart');
    if (!ctx) return;
    
    if (charts.state) {
        charts.state.destroy();
    }
    
    const topStates = asiData.states.slice(0, 5);
    
    charts.state = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'States',
                data: topStates.map(state => ({
                    x: state.factories,
                    y: state.nvaPerFactory,
                    label: state.name
                })),
                backgroundColor: 'rgba(52, 152, 219, 0.8)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 2,
                pointRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Q4: Why does Gujarat outperform Tamil Nadu?',
                    font: { size: 16, weight: 'bold' }
                },
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            return context[0].raw.label;
                        },
                        label: function(context) {
                            const state = topStates.find(s => s.name === context.raw.label);
                            return [
                                `Factories: ${state.factories.toLocaleString()}`,
                                `NVA per Factory: ₹${state.nvaPerFactory.toFixed(1)} Cr`,
                                `Workers: ${state.workers.toLocaleString()}`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Number of Factories'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'NVA per Factory (Rs. Crores)'
                    }
                }
            }
        }
    });
}

function updateStateChart() {
    const comparison = document.getElementById('stateComparisonSelect').value;
    let data, title;
    
    switch(comparison) {
        case 'top5':
            data = asiData.states.slice(0, 5);
            title = 'Top 5 States by Factory Count';
            break;
        case 'top5productivity':
            data = [...asiData.states].sort((a, b) => b.nvaPerFactory - a.nvaPerFactory).slice(0, 5);
            title = 'Top 5 States by Productivity';
            break;
        case 'gujarat_tn':
            data = asiData.states.filter(s => s.name === 'Gujarat' || s.name === 'Tamil Nadu');
            title = 'Gujarat vs Tamil Nadu Comparison';
            break;
    }
    
    charts.state.data.datasets[0].data = data.map(state => ({
        x: state.factories,
        y: state.nvaPerFactory,
        label: state.name
    }));
    
    charts.state.options.plugins.title.text = title;
    charts.state.update();
}

function createSummaryChart() {
    const ctx = document.getElementById('summaryChart');
    if (!ctx) return;
    
    if (charts.summary) {
        charts.summary.destroy();
    }
    
    const topStates = asiData.states.slice(0, 5);
    
    charts.summary = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: topStates.map(s => s.name),
            datasets: [{
                data: topStates.map(s => s.factories),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 205, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(153, 102, 255, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 205, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Q5: What are the key policy recommendations?',
                    font: { size: 16, weight: 'bold' }
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Utility functions
function formatNumber(num) {
    if (num >= 10000000) {
        return (num / 10000000).toFixed(1) + ' Cr';
    } else if (num >= 100000) {
        return (num / 100000).toFixed(1) + ' L';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function animateValue(element, start, end, duration) {
    const startTimestamp = performance.now();
    const step = (timestamp) => {
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current.toLocaleString();
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    };
    requestAnimationFrame(step);
}

// Initialize animations when sections become visible
function animateMetrics() {
    const metrics = document.querySelectorAll('.metric-value');
    metrics.forEach(metric => {
        const finalValue = metric.textContent;
        if (finalValue.includes('260,061')) {
            animateValue(metric, 0, 260061, 2000);
        } else if (finalValue.includes('15.5M')) {
            animateValue(metric, 0, 15500000, 2000);
        }
    });
}

// Add smooth scrolling and animations
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    document.querySelectorAll('.metric-card, .insight-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Export functionality
function exportData() {
    const data = {
        historical: asiData.historical,
        states: asiData.states,
        industries: asiData.industries,
        timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'asi_analysis_data.json';
    a.click();
    URL.revokeObjectURL(url);
}

// Print functionality
function printReport() {
    window.print();
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentSection < totalSections - 1) {
        nextSection();
    } else if (e.key === 'ArrowLeft' && currentSection > 0) {
        prevSection();
    } else if (e.key === 'Home') {
        showSection(0);
    } else if (e.key === 'End') {
        showSection(totalSections - 1);
    }
});

// Add touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && currentSection < totalSections - 1) {
            // Swipe left - next section
            nextSection();
        } else if (diff < 0 && currentSection > 0) {
            // Swipe right - previous section
            prevSection();
        }
    }
}

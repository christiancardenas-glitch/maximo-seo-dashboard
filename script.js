// Tab Navigation
function switchTab(tabName) {
    // Remove active class from all buttons and contents
    document.querySelectorAll('.seo-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.seo-tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked button and corresponding content
    const button = document.querySelector(`[data-tab="${tabName}"]`);
    if (button) {
        button.classList.add('active');
    }
    document.getElementById(tabName).classList.add('active');
    
    // Reinitialize charts if needed
    if (tabName === 'overview') {
        setTimeout(initOverviewCharts, 100);
    } else if (tabName === 'keywords') {
        setTimeout(initKeywordCharts, 100);
    }
}

// Attach tab button event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.seo-tab-btn').forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });
});

// Initialize Overview Charts
function initOverviewCharts() {
    // Page Comparison Chart
    const pageCompCtx = document.getElementById('pageComparisonChart');
    if (pageCompCtx && !pageCompCtx.chart) {
        pageCompCtx.chart = new Chart(pageCompCtx, {
            type: 'bar',
            data: {
                labels: ['APM', 'EAM', 'Predictive Maintenance'],
                datasets: [
                    {
                        label: 'Current Ranking',
                        data: [7, 0, 1],
                        backgroundColor: 'rgba(255, 152, 0, 0.8)',
                        borderColor: 'rgba(255, 152, 0, 1)',
                        borderWidth: 2
                    },
                    {
                        label: 'Target Ranking',
                        data: [3, 3, 1],
                        backgroundColor: 'rgba(76, 175, 80, 0.8)',
                        borderColor: 'rgba(76, 175, 80, 1)',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y === 0) {
                                    label += 'Not Ranking';
                                } else {
                                    label += '#' + context.parsed.y;
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        reverse: true,
                        max: 10,
                        ticks: {
                            callback: function(value) {
                                return value === 0 ? 'N/A' : '#' + value;
                            }
                        },
                        title: {
                            display: true,
                            text: 'Ranking Position (lower is better)'
                        }
                    }
                }
            }
        });
    }

    // Priority Chart
    const priorityCtx = document.getElementById('priorityChart');
    if (priorityCtx && !priorityCtx.chart) {
        priorityCtx.chart = new Chart(priorityCtx, {
            type: 'doughnut',
            data: {
                labels: ['APM - High Priority', 'EAM - High Priority', 'Predictive - Medium Priority'],
                datasets: [{
                    data: [40, 40, 20],
                    backgroundColor: [
                        'rgba(244, 67, 54, 0.8)',
                        'rgba(244, 67, 54, 0.8)',
                        'rgba(255, 152, 0, 0.8)'
                    ],
                    borderColor: '#fff',
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }
}

// Initialize Keyword Charts
function initKeywordCharts() {
    // Keyword Volume Chart
    const volumeCtx = document.getElementById('keywordVolumeChart');
    if (volumeCtx && !volumeCtx.chart) {
        volumeCtx.chart = new Chart(volumeCtx, {
            type: 'bar',
            data: {
                labels: [
                    'predictive maintenance software',
                    'predictive maintenance solutions',
                    'predictive maintenance tools',
                    'APM software',
                    'EAM software'
                ],
                datasets: [{
                    label: 'US Search Volume',
                    data: [1300, 350, 350, 500, 600],
                    backgroundColor: 'rgba(15, 98, 254, 0.8)',
                    borderColor: 'rgba(15, 98, 254, 1)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Monthly Search Volume'
                        }
                    }
                }
            }
        });
    }

    // Keyword Opportunity Chart
    const opportunityCtx = document.getElementById('keywordOpportunityChart');
    if (opportunityCtx && !opportunityCtx.chart) {
        opportunityCtx.chart = new Chart(opportunityCtx, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: 'High Priority',
                        data: [
                            { x: 70, y: 1300, label: 'predictive maintenance software' },
                            { x: 65, y: 500, label: 'APM software' },
                            { x: 68, y: 600, label: 'EAM software' }
                        ],
                        backgroundColor: 'rgba(244, 67, 54, 0.8)',
                        borderColor: 'rgba(244, 67, 54, 1)',
                        pointRadius: 8
                    },
                    {
                        label: 'Medium Priority',
                        data: [
                            { x: 55, y: 350, label: 'predictive maintenance solutions' },
                            { x: 58, y: 350, label: 'predictive maintenance tools' },
                            { x: 45, y: 250, label: 'predictive maintenance platform' }
                        ],
                        backgroundColor: 'rgba(255, 152, 0, 0.8)',
                        borderColor: 'rgba(255, 152, 0, 1)',
                        pointRadius: 8
                    },
                    {
                        label: 'Low Priority',
                        data: [
                            { x: 40, y: 40, label: 'ai software predictive maintenance' },
                            { x: 35, y: 60, label: 'iot predictive maintenance' }
                        ],
                        backgroundColor: 'rgba(76, 175, 80, 0.8)',
                        borderColor: 'rgba(76, 175, 80, 1)',
                        pointRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return [
                                    context.dataset.label,
                                    'Difficulty: ' + context.parsed.x,
                                    'Volume: ' + context.parsed.y
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Keyword Difficulty'
                        },
                        min: 0,
                        max: 100
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Search Volume'
                        },
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Animate numbers on scroll
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-content h3, .outcome-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                
                // Skip if already animated
                if (target.dataset.animated) return;
                target.dataset.animated = 'true';
                
                // Extract number
                const hasPlus = text.includes('+');
                const hasMinus = text.includes('-');
                const hasPercent = text.includes('%');
                const hasHash = text.includes('#');
                const number = parseFloat(text.replace(/[^0-9.-]/g, ''));
                
                if (!isNaN(number)) {
                    let current = 0;
                    const increment = number / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if ((increment > 0 && current >= number) || (increment < 0 && current <= number)) {
                            current = number;
                            clearInterval(timer);
                        }
                        let displayValue = Math.abs(current).toFixed(number % 1 === 0 ? 0 : 1);
                        if (hasPlus && current > 0) displayValue = '+' + displayValue;
                        if (hasMinus && current < 0) displayValue = '-' + displayValue;
                        if (hasHash) displayValue = '#' + displayValue;
                        if (hasPercent) displayValue += '%';
                        target.textContent = displayValue;
                    }, 20);
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    numbers.forEach(number => observer.observe(number));
}

// Add hover effects to cards
function addCardEffects() {
    const cards = document.querySelectorAll('.page-card, .analysis-card, .action-card, .outcome-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Print functionality
function setupPrint() {
    const printBtn = document.createElement('button');
    printBtn.textContent = '🖨️ Print Report';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 25px;
        background: linear-gradient(135deg, #0F62FE 0%, #0043CE 100%);
        color: white;
        border: none;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(15, 98, 254, 0.3);
        z-index: 1000;
        transition: all 0.3s;
    `;
    
    printBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 16px rgba(15, 98, 254, 0.4)';
    });
    
    printBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(15, 98, 254, 0.3)';
    });
    
    printBtn.addEventListener('click', () => {
        window.print();
    });
    
    document.body.appendChild(printBtn);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Press 1-6 to switch tabs
    if (e.key >= '1' && e.key <= '6') {
        const tabs = ['overview', 'apm', 'eam', 'predictive', 'keywords', 'roadmap'];
        const index = parseInt(e.key) - 1;
        if (tabs[index]) {
            switchTab(tabs[index]);
        }
    }
    
    // Press P to print
    if (e.key === 'p' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        window.print();
    }
});

// Highlight recommendations on hover
function setupRecommendationHighlight() {
    const recommendations = document.querySelectorAll('.recommendation-item');
    
    recommendations.forEach(rec => {
        rec.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
            this.style.transform = 'translateX(5px)';
        });
        
        rec.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
            this.style.transform = 'translateX(0)';
        });
    });
}

// Animate timeline phases
function animateTimeline() {
    const phases = document.querySelectorAll('.timeline-phase');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateX(-20px)';
                    entry.target.style.transition = 'all 0.5s';
                    
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, 50);
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    phases.forEach(phase => observer.observe(phase));
}

// Export functionality
function setupExport() {
    const exportBtn = document.createElement('button');
    exportBtn.textContent = '📊 Export Data';
    exportBtn.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 20px;
        padding: 15px 25px;
        background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
        color: white;
        border: none;
        border-radius: 25px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
        z-index: 1000;
        transition: all 0.3s;
    `;
    
    exportBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 16px rgba(76, 175, 80, 0.4)';
    });
    
    exportBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(76, 175, 80, 0.3)';
    });
    
    exportBtn.addEventListener('click', () => {
        const data = {
            audit_date: '2026',
            pages_analyzed: 3,
            pages: {
                apm: {
                    name: 'Asset Performance Management',
                    current_ranking: 7,
                    target_ranking: 3,
                    status: 'Needs Optimization',
                    primary_keyword: 'asset performance management software'
                },
                eam: {
                    name: 'Enterprise Asset Management',
                    current_ranking: 'Not Ranking',
                    target_ranking: 3,
                    status: 'Needs Optimization',
                    primary_keyword: 'enterprise asset management software'
                },
                predictive: {
                    name: 'Predictive Maintenance',
                    current_ranking: 1,
                    target_ranking: 1,
                    status: 'Performing Well',
                    primary_keyword: 'predictive maintenance software'
                }
            },
            expected_outcomes: {
                traffic_increase: '30-50%',
                timeframe: '6 months',
                ranking_target: 'Top 3',
                session_duration: '+20%',
                qualified_leads: '+15-20%'
            }
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'maximo-seo-audit-2026.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('SEO audit data exported successfully!');
    });
    
    document.body.appendChild(exportBtn);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize charts after a short delay
    setTimeout(initOverviewCharts, 500);
    
    // Animate numbers
    animateNumbers();
    
    // Add card effects
    addCardEffects();
    
    // Setup print button
    setupPrint();
    
    // Setup export button
    setupExport();
    
    // Setup recommendation highlight
    setupRecommendationHighlight();
    
    // Animate timeline
    animateTimeline();
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    console.log('🔍 SEO Audit Dashboard Loaded Successfully!');
    console.log('💡 Keyboard Shortcuts:');
    console.log('   - Press 1-6 to switch between tabs');
    console.log('   - Press Ctrl/Cmd + P to print');
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Made with Bob

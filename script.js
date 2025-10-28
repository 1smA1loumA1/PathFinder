document.addEventListener('DOMContentLoaded', function() {
    // Initialize Chart.js for slide 3
    const ctx = document.getElementById('radarChart').getContext('2d');
    const radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Data', 'Logistique', 'Marketing', 'Finance', 'UX Design', 'Technique'],
            datasets: [{
                label: 'Profil',
                data: [85, 70, 40, 30, 75, 60],
                fill: true,
                backgroundColor: 'rgba(33, 150, 243, 0.2)',
                borderColor: '#2196f3',
                pointBackgroundColor: '#ff8c00',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#ff8c00'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            elements: {
                line: {
                    borderWidth: 2
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(26, 77, 143, 0.2)'
                    },
                    grid: {
                        color: 'rgba(26, 77, 143, 0.1)'
                    },
                    ticks: {
                        display: false,
                        beginAtZero: true,
                        max: 100
                    },
                    pointLabels: {
                        font: {
                            size: 10,
                            family: 'Poppins'
                        },
                        color: '#666'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
});
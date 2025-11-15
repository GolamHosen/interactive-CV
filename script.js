 document.addEventListener('DOMContentLoaded', () => {
            
            const navLinks = document.querySelectorAll('.nav-link');
            const pageSections = document.querySelectorAll('.page-section');

            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href').substring(1);
                    
                    pageSections.forEach(section => {
                        if (section.id === targetId) {
                            section.classList.remove('hidden');
                        } else {
                            section.classList.add('hidden');
                        }
                    });

                    navLinks.forEach(navLink => {
                        navLink.classList.remove('active');
                    });
                    
                    link.classList.add('active');
                });
            });

            const experienceTabs = document.querySelectorAll('.tab-button');
            const jobPanes = document.querySelectorAll('.job-pane');

            experienceTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const targetId = tab.getAttribute('data-target');

                    jobPanes.forEach(pane => {
                        if (pane.id === targetId) {
                            pane.classList.remove('hidden');
                        } else {
                            pane.classList.add('hidden');
                        }
                    });

                    experienceTabs.forEach(t => {
                        t.classList.remove('active', 'bg-indigo-600', 'text-white', 'border-indigo-600');
                        t.classList.add('bg-white', 'text-gray-700', 'border-gray-300');
                    });

                    tab.classList.add('active', 'bg-indigo-600', 'text-white', 'border-indigo-600');
                    tab.classList.remove('bg-white', 'text-gray-700', 'border-gray-300');
                });
            });

            const skillTabs = document.querySelectorAll('.skill-tab-button');
            const skillPanes = document.querySelectorAll('.skill-pane');

            skillTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const targetId = tab.getAttribute('data-target');

                    skillPanes.forEach(pane => {
                        if (pane.id === targetId) {
                            pane.classList.remove('hidden');
                        } else {
                            pane.classList.add('hidden');
                        }
                    });
                    
                    skillTabs.forEach(t => {
                        t.classList.remove('active', 'bg-indigo-600', 'text-white');
                        t.classList.add('bg-gray-200', 'text-gray-700');
                    });

                    tab.classList.add('active', 'bg-indigo-600', 'text-white');
                    tab.classList.remove('bg-gray-200', 'text-gray-700');
                });
            });

            const ctx = document.getElementById('skillsChart').getContext('2d');
            const skillsChart = new Chart(ctx, {
                type: 'polarArea',
                data: {
                    labels: [
                        'Frontend', 
                        'Backend & DB', 
                        'Styling', 
                        'Auth & Security', 
                        'Tools & Dev', 
                        'AI-Assisted'
                    ],
                    datasets: [{
                        label: 'Skill Categories',
                        data: [5, 5, 5, 8, 7, 5],
                        backgroundColor: [
                            'rgba(79, 70, 229, 0.7)',
                            'rgba(55, 65, 81, 0.7)',
                            'rgba(3, 105, 161, 0.7)',
                            'rgba(217, 119, 6, 0.7)',
                            'rgba(22, 163, 74, 0.7)',
                            'rgba(192, 38, 211, 0.7)'
                        ],
                        borderColor: [
                            'rgba(79, 70, 229, 1)',
                            'rgba(55, 65, 81, 1)',
                            'rgba(3, 105, 161, 1)',
                            'rgba(217, 119, 6, 1)',
                            'rgba(22, 163, 74, 1)',
                            'rgba(192, 38, 211, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            angleLines: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.1)'
                            },
                            pointLabels: {
                                font: {
                                    size: 13,
                                    weight: 'bold'
                                }
                            },
                            ticks: {
                                backdropColor: 'rgba(255, 255, 255, 0.75)',
                                backdropPadding: 5
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                font: {
                                    size: 12
                                }
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    return ` ${context.label}: ${context.raw} skills`;
                                }
                            }
                        }
                    }
                }
            });
        });
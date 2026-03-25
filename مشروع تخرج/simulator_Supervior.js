
        let contributionChart = null;
        
        // بيانات تجريبية لأعضاء الفريق
        const teamMembers = [
            { name: 'أحمد محمد', contribution: 85, tasks: 12 },
            { name: 'فاطمة علي', contribution: 92, tasks: 15 },
            { name: 'محمد خالد', contribution: 78, tasks: 10 },
            { name: 'سارة أحمد', contribution: 88, tasks: 13 }
        ];

        // البحث عن المشاريع
        document.getElementById('searchForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const searchTerm = document.getElementById('searchInput').value.toUpperCase();
            const projects = JSON.parse(localStorage.getItem('projects')) || [];
            
            const results = projects.filter(p => 
                p.code.includes(searchTerm) || 
                p.name.includes(searchTerm)
            );
            
            displayProjects(results);
        });

        // عرض المشاريع
        function displayProjects(projects) {
            const container = document.getElementById('projectsContainer');
            
            if (projects.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">❌</div>
                        <h3>لم يتم العثور على مشاريع</h3>
                        <p>جرب البحث برمز مشروع مختلف أو اسم مشروع آخر</p>
                    </div>
                `;
                return;
            }
            
            const projectsList = document.createElement('div');
            projectsList.className = 'projects-list';
            
            projects.forEach(project => {
                const progress = Math.floor(Math.random() * 40) + 60; // 60-100%
                
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <div class="project-header">
                        <div class="project-info">
                            <h3>${project.name}</h3>
                            <p>${project.course} • الموعد النهائي: ${project.deadline}</p>
                        </div>
                        <div class="project-code">${project.code}</div>
                    </div>
                    
                    <div class="progress-info">
                        <span>التقدم الإجمالي</span>
                        <span>${progress}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    
                    <button class="view-btn" onclick='viewProject(${JSON.stringify(project)}, ${progress})'>
                        عرض التفاصيل الكاملة
                    </button>
                `;
                
                projectsList.appendChild(card);
            });
            
            container.innerHTML = '';
            container.appendChild(projectsList);
        }

        // عرض تفاصيل المشروع
        function viewProject(project, progress) {
            document.getElementById('modalProjectName').textContent = project.name;
            document.getElementById('modalProjectCourse').textContent = project.course;
            document.getElementById('modalProgress').textContent = progress + '%';
            
            // تحريك شريط التقدم
            setTimeout(() => {
                document.getElementById('modalProgressBar').style.width = progress + '%';
            }, 100);
            
            // عرض الأعضاء
            displayMembers();
            
            // رسم الرسم البياني
            drawChart();
            
            // فتح النافذة
            document.getElementById('projectModal').classList.add('active');
        }

        // عرض الأعضاء
        function displayMembers() {
            const grid = document.getElementById('membersGrid');
            grid.innerHTML = '';
            
            teamMembers.forEach(member => {
                const card = document.createElement('div');
                card.className = 'member-card';
                card.innerHTML = `
                    <h4>${member.name}</h4>
                    <div class="contribution-circle" style="--progress: ${member.contribution}%">
                        ${member.contribution}%
                    </div>
                    <p style="color: #CBB4DB; font-size: 14px;">${member.tasks} مهمة</p>
                `;
                grid.appendChild(card);
            });
        }

        // رسم الرسم البياني
        function drawChart() {
            const ctx = document.getElementById('contributionChart').getContext('2d');
            
            // حذف الرسم البياني القديم إذا كان موجوداً
            if (contributionChart) {
                contributionChart.destroy();
            }
            
            contributionChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: teamMembers.map(m => m.name),
                    datasets: [
                        {
                            label: 'نسبة المساهمة (%)',
                            data: teamMembers.map(m => m.contribution),
                            backgroundColor: '#9F66C6',
                            borderRadius: 8
                        },
                        {
                            label: 'عدد المهام',
                            data: teamMembers.map(m => m.tasks),
                            backgroundColor: '#CBB4DB',
                            borderRadius: 8
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#FFFFFF'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                color: '#CBB4DB'
                            },
                            grid: {
                                color: '#605866'
                            }
                        },
                        x: {
                            ticks: {
                                color: '#CBB4DB'
                            },
                            grid: {
                                color: '#605866'
                            }
                        }
                    }
                }
            });
        }

        // إغلاق النافذة
        function closeModal() {
            document.getElementById('projectModal').classList.remove('active');
        }

        // حفظ الملاحظات
        function saveNotes() {
            const notes = document.getElementById('supervisorNotes').value;
            alert('✅ تم حفظ الملاحظات بنجاح!');
        }

        // تسجيل الخروج
        function logout() {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userRole');
            window.location.href = 'login.html';
        }

        // عرض جميع المشاريع عند التحميل
        window.addEventListener('load', function() {
            const projects = JSON.parse(localStorage.getItem('projects')) || [];
            if (projects.length > 0) {
                displayProjects(projects);
            }
        });
  const projectsData = {
  project1: [
    { name: "أحمد", progress: 85, time: 80, teamwork: 90 },
    { name: "سارة", progress: 95, time: 92, teamwork: 88 }
  ],
  project2: [
    { name: "نورة", progress: 90, time: 85, teamwork: 92 },
    { name: "محمد", progress: 70, time: 65, teamwork: 75 }
  ]
};

function showProjects() {
  document.getElementById("projectsSection").classList.remove("hidden");
  document.getElementById("studentsSection").classList.add("hidden");
}

function calculateFinal(student) {
  return Math.round(
    student.progress * 0.4 +
    student.time * 0.35 +
    student.teamwork * 0.25
  );
}

function getGrade(score) {
  if (score >= 90) return { text: "ممتاز", class: "grade-excellent" };
  if (score >= 80) return { text: "جيد جدًا", class: "grade-verygood" };
  if (score >= 70) return { text: "جيد", class: "grade-good" };
  return { text: "ضعيف", class: "grade-poor" };
}

function showStudents(projectKey) {
  const table = document.getElementById("studentsTable");
  table.innerHTML = "";

  projectsData[projectKey].forEach(student => {
    const finalScore = calculateFinal(student);
    const grade = getGrade(finalScore);

    table.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.progress}%</td>
        <td>${student.time}%</td>
        <td>${student.teamwork}%</td>
        <td>${finalScore}%</td>
        <td class="${grade.class}">${grade.text}</td>
      </tr>
    `;
  });

  document.getElementById("studentsSection").classList.remove("hidden");
}
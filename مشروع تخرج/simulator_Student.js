
        // بيانات تجريبية للمهام
        const sampleTasks = [
            { 
                id: 1,
                name: 'بحث عن الذكاء الاصطناعي', 
                status: 'completed',
                statusText: 'مكتملة',
                deadline: '2024-03-15',
                progress: 100,
                link: 'https://unitrack.edu/task/TASK001'
            },
            { 
                id: 2,
                name: 'تصميم واجهة المستخدم', 
                status: 'in-progress',
                statusText: 'قيد التنفيذ',
                deadline: '2024-03-20',
                progress: 60,
                link: 'https://unitrack.edu/task/TASK002'
            },
            { 
                id: 3,
                name: 'كتابة التقرير النهائي', 
                status: 'not-started',
                statusText: 'لم تبدأ',
                deadline: '2024-03-25',
                progress: 0,
                link: 'https://unitrack.edu/task/TASK003'
            }
        ];

        // تحميل المشاريع
        function loadProjects() {
            const studentProjects = JSON.parse(localStorage.getItem('studentProjects')) || [];
            const container = document.getElementById('projectsContainer');
            
            if (studentProjects.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">📦</div>
                        <h3>لم تنضم لأي مشروع بعد</h3>
                        <p>اضغط على زر "الانضمام لمشروع" في الأعلى وأدخل رمز المشروع الذي حصلت عليه من قائد فريقك</p>
                        <button class="btn-join" onclick="window.location.href='project join.html'" style="padding: 12px 24px; font-size: 16px;">
                            الانضمام الآن
                        </button>
                    </div>
                `;
                return;
            }
            
            const projectsGrid = document.createElement('div');
            projectsGrid.className = 'projects-grid';
            
            studentProjects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <div class="project-header">
                        <div>
                            <div class="project-title">${project.name}</div>
                            <p class="project-meta">${project.course}</p>
                        </div>
                        <div class="project-code">${project.code}</div>
                    </div>
                    <p class="project-meta">التسليم: ${project.deadline}</p>
                `;
                projectsGrid.appendChild(card);
            });
            
            container.innerHTML = '';
            container.appendChild(projectsGrid);
        }

        // تحميل المهام
        function loadTasks() {
            const container = document.getElementById('tasksContainer');
            const tasksDiv = document.createElement('div');
            tasksDiv.className = 'tasks-list';
            
            // حساب الإحصائيات
            const total = sampleTasks.length;
            const completed = sampleTasks.filter(t => t.status === 'completed').length;
            const upcoming = sampleTasks.filter(t => t.status === 'not-started').length;
            
            document.getElementById('totalTasks').textContent = total;
            document.getElementById('completedTasks').textContent = completed;
            document.getElementById('upcomingTasks').textContent = upcoming;
            
            // حساب نسبة المساهمة
            const contribution = Math.round((completed / total) * 100) || 0;
            setTimeout(() => {
                document.getElementById('contributionFill').style.width = contribution + '%';
                document.getElementById('contributionText').textContent = contribution + '%';
            }, 500);
            
            // عرض المهام
            sampleTasks.forEach(task => {
                const card = document.createElement('div');
                card.className = 'task-card';
                card.onclick = () => {
                    alert(`رابط المهمة: ${task.link}\n\nيمكنك نسخ هذا الرابط ومشاركته`);
                };
                
                card.innerHTML = `
                    <div class="task-info">
                        <h3>${task.name}</h3>
                        <p>موعد التسليم: ${task.deadline}</p>
                    </div>
                    <div class="task-status status-${task.status}">
                        ${task.statusText}
                    </div>
                `;
                
                tasksDiv.appendChild(card);
            });
            
            container.innerHTML = '';
            container.appendChild(tasksDiv);
        }

        // تسجيل الخروج
        function logout() {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userRole');
            window.location.href = 'login.html';
        }

        // تحميل البيانات عند بدء الصفحة
        window.addEventListener('load', function() {
            loadProjects();
            loadTasks();
        });
  
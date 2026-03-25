
        // بيانات تجريبية
        let projects = JSON.parse(localStorage.getItem('projects')) || [];
        let teamMembers = [
            { name: 'أحمد محمد', email: 'ahmed@uni.edu', contribution: 85, tasks: 12, specialty: 'coding' },
            { name: 'فاطمة علي', email: 'fatima@uni.edu', contribution: 92, tasks: 15, specialty: 'research' },
            { name: 'محمد خالد', email: 'mohammed@uni.edu', contribution: 78, tasks: 10, specialty: 'design' },
            { name: 'سارة أحمد', email: 'sara@uni.edu', contribution: 88, tasks: 13, specialty: 'coding' }
        ];

        // تبديل التبويبات
        function switchTab(tabName) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            if (tabName === 'projects') {
                displayProjects();
            } else if (tabName === 'tasks') {
                displayMembers();
            }
        }

        // إنشاء مشروع
        document.getElementById('createProjectForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const projectCode = generateCode();
            const projectName = document.getElementById('projectName').value;
            const projectDesc = document.getElementById('projectDesc').value;
            const projectCourse = document.getElementById('projectCourse').value;
            const projectDeadline = document.getElementById('projectDeadline').value;
            
            const project = {
                code: projectCode,
                name: projectName,
                description: projectDesc,
                course: projectCourse,
                deadline: projectDeadline,
                progress: 0,
                createdAt: new Date().toISOString()
            };
            
            projects.push(project);
            localStorage.setItem('projects', JSON.stringify(projects));
            
            document.getElementById('projectCode').textContent = projectCode;
            document.getElementById('inviteLink').textContent = `https://unitrack.edu/join?code=${projectCode}`;
            document.getElementById('inviteBox').style.display = 'block';
            
            this.reset();
        });

        // توليد رمز عشوائي
        function generateCode() {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
            let code = '';
            for (let i = 0; i < 6; i++) {
                code += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return code;
        }

        // نسخ الرمز
        function copyCode() {
            const code = document.getElementById('projectCode').textContent;
            navigator.clipboard.writeText(code);
            alert('تم نسخ الرمز!');
        }

        // نسخ الرابط
        function copyLink() {
            const link = document.getElementById('inviteLink').textContent;
            navigator.clipboard.writeText(link);
            alert('تم نسخ الرابط!');
        }

        // عرض المشاريع
        function displayProjects() {
            const projectsList = document.getElementById('projectsList');
            projectsList.innerHTML = '';
            
            if (projects.length === 0) {
                projectsList.innerHTML = '<p style="color: #CBB4DB; text-align: center;">لا توجد مشاريع حالياً. قم بإنشاء مشروع جديد!</p>';
                return;
            }
            
            projects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
                    <div class="project-header">
                        <div>
                            <div class="project-title">${project.name}</div>
                            <p style="color: #CBB4DB; font-size: 14px;">${project.course}</p>
                        </div>
                        <div class="project-code">${project.code}</div>
                    </div>
                    <p style="color: #CBB4DB; margin-bottom: 10px;">التسليم: ${project.deadline}</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                `;
                projectsList.appendChild(card);
            });
        }

        // عرض الأعضاء
        function displayMembers() {
            const membersList = document.getElementById('membersList');
            const taskAssignee = document.getElementById('taskAssignee');
            
            membersList.innerHTML = '';
            taskAssignee.innerHTML = '';
            
            teamMembers.forEach(member => {
                const card = document.createElement('div');
                card.className = 'member-card';
                card.innerHTML = `
                    <div class="member-info">
                        <h3>${member.name}</h3>
                        <p>${member.email} • ${member.tasks} مهمة</p>
                    </div>
                    <div class="contribution-badge">${member.contribution}%</div>
                `;
                membersList.appendChild(card);
                
                const option = document.createElement('option');
                option.value = member.email;
                option.textContent = member.name;
                taskAssignee.appendChild(option);
            });
        }

        // فتح نافذة المهمة
        function openTaskModal() {
            document.getElementById('taskModal').classList.add('active');
        }

        // إغلاق نافذة المهمة
        function closeTaskModal() {
            document.getElementById('taskModal').classList.remove('active');
        }

        // اقتراح عضو ذكي
        function suggestMember() {
            const taskType = document.getElementById('taskType').value;
            const suggested = teamMembers.find(m => m.specialty === taskType);
            
            if (suggested) {
                document.getElementById('suggestion').innerHTML = `
                    💡 <strong>اقتراح ذكي:</strong> العضو المقترح: ${suggested.name} (معدل إنجاز ${suggested.contribution}%)
                `;
            }
        }

        // إنشاء مهمة
        document.getElementById('taskForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const taskId = 'TASK' + Math.random().toString(36).substr(2, 6).toUpperCase();
            alert(`تم إنشاء المهمة بنجاح!\nرابط المهمة: https://unitrack.edu/task/${taskId}`);
            
            closeTaskModal();
            this.reset();
        });

        // تسجيل الخروج
        function logout() {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userRole');
            window.location.href = 'login.html';
        }

        // عرض المشاريع عند التحميل
        displayProjects();
         
    
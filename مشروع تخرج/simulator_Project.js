
        // التحقق من الرمز في الرابط
        window.addEventListener('load', function() {
            const urlParams = new URLSearchParams(window.location.search);
            const code = urlParams.get('code');
            
            if (code) {
                document.getElementById('projectCode').value = code;
                document.getElementById('joinForm').dispatchEvent(new Event('submit'));
            }
        });

        // نموذج الانضمام
        document.getElementById('joinForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const code = document.getElementById('projectCode').value.toUpperCase();
            const errorMsg = document.getElementById('errorMessage');
            const successMsg = document.getElementById('successMessage');
            
            // إخفاء الرسائل
            errorMsg.style.display = 'none';
            successMsg.style.display = 'none';
            
            // التحقق من المشاريع المحفوظة
            const projects = JSON.parse(localStorage.getItem('projects')) || [];
            const project = projects.find(p => p.code === code);
            
            if (project) {
                // الرمز صحيح
                successMsg.style.display = 'block';
                
                // حفظ المشروع للطالب
                let studentProjects = JSON.parse(localStorage.getItem('studentProjects')) || [];
                
                // التحقق من عدم التكرار
                if (!studentProjects.find(p => p.code === code)) {
                    studentProjects.push(project);
                    localStorage.setItem('studentProjects', JSON.stringify(studentProjects));
                }
                
                // التوجيه بعد 2 ثانية
                setTimeout(() => {
                    window.location.href = 'student-dashboard.html';
                }, 2000);
            } else {
                // الرمز خاطئ
                errorMsg.style.display = 'block';
                
                // إضافة اهتزاز للحقل
                const input = document.getElementById('projectCode');
                input.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    input.style.animation = '';
                }, 500);
            }
        });

        // تأثير الاهتزاز
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
            }
        `;
        document.head.appendChild(style);
    
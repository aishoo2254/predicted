
        let selectedRole = null;

        // اختيار الدور
        document.querySelectorAll('.role-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                selectedRole = this.dataset.role;
            });
        });

        // تسجيل الدخول
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!selectedRole) {
                alert('يرجى اختيار الدور أولاً');
                return;
            }

            const email = document.getElementById('email').value;
            
            // حفظ بيانات المستخدم
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userRole', selectedRole);

            // التوجيه حسب الدور
            if (selectedRole === 'student') {
                window.location.href = 'Student dashboard.html';
            } else if (selectedRole === 'leader') {
                window.location.href = 'Leader dashboard.html';
            } else if (selectedRole === 'supervisor') {
                window.location.href = 'Supervisor dashboard.html';
            }
        });
 // تأثير دخول ناعم للمربعات
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".feature-card");

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 200);
  });
});
document.getElementById("start-btn").addEventListener("click", function () {
  document.getElementById("login-box").style.display = "block";
  document.getElementById("login-box").scrollIntoView({ behavior: "smooth" });
});


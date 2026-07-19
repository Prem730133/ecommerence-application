// Authentication Form Submission Handling Script

document.addEventListener("DOMContentLoaded", function() {
    initAuth();
});

function initAuth() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    // Login logic
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            const email = document.getElementById("email").value.trim().toLowerCase();
            const password = document.getElementById("password").value;

            // Load registered users
            const users = JSON.parse(localStorage.getItem("users")) || [];
            
            // Default mock user if no users registered
            if (users.length === 0) {
                // Add a default user to play with
                users.push({
                    name: "John Doe",
                    email: "john@example.com",
                    phone: "9876543210",
                    password: "password"
                });
                localStorage.setItem("users", JSON.stringify(users));
            }

            const matchedUser = users.find(u => u.email === email && u.password === password);

            if (matchedUser) {
                // Store active session
                localStorage.setItem("currentUser", JSON.stringify({
                    name: matchedUser.name,
                    email: matchedUser.email,
                    phone: matchedUser.phone
                }));

                window.showToast(`Welcome back, ${matchedUser.name}!`, "success");
                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1200);
            } else {
                window.showToast("Invalid email or password!", "error");
            }
        });
    }

    // Register logic
    if (registerForm) {
        registerForm.addEventListener("submit", function(e) {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim().toLowerCase();
            const phone = document.getElementById("phone").value.trim();
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            // Basic validation
            if (password !== confirmPassword) {
                window.showToast("Passwords do not match!", "error");
                return;
            }

            const users = JSON.parse(localStorage.getItem("users")) || [];
            const userExists = users.some(u => u.email === email);

            if (userExists) {
                window.showToast("Email is already registered!", "error");
                return;
            }

            // Create new user
            const newUser = {
                name: name,
                email: email,
                phone: phone,
                password: password
            };

            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));

            // Log user in automatically
            localStorage.setItem("currentUser", JSON.stringify({
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone
            }));

            window.showToast("Registration successful! Welcome!", "success");
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1200);
        });
    }
}
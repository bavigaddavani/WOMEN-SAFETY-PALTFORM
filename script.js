console.log("SafeHer Script Loaded");

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // REGISTER
    // ==========================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                alert("Passwords do not match");
                return;
            }

            const userData = {

                name: document.getElementById("name").value.trim(),

                email: document.getElementById("email").value.trim(),

                phone: document.getElementById("phone").value.trim(),

                password: password,

                emergencyContact: {

                    name: document.getElementById("contact1Name").value.trim(),

                    phone: document.getElementById("contact1Phone").value.trim()

                }

            };

            try {

                const response = await fetch("http://localhost:5000/api/register", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(userData)

                });

                const data = await response.json();

                alert(data.message);

                if (response.ok) {

                    window.location.href = "login.html";

                }

            } catch (err) {

                console.log(err);

                alert("Cannot connect to server.");

            }

        });

    }


    // ==========================
    // LOGIN
    // ==========================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();

            const password = document.getElementById("loginPassword").value;

            try {

                const response = await fetch("http://localhost:5000/api/login", {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify({

                        email,

                        password

                    })

                });

                const data = await response.json();

                if (response.ok) {

                    localStorage.setItem(

                        "safeHerUser",

                        JSON.stringify(data.user)

                    );

                    alert("Login Successful");

                    window.location.href = "user-dashboard.html";

                } else {

                    alert(data.message);

                }

            } catch (err) {

                console.log(err);

                alert("Server not connected");

            }

        });

    }


    // ==========================
    // USER DASHBOARD
    // ==========================

    const user = JSON.parse(localStorage.getItem("safeHerUser"));

    if (user) {

        if (document.getElementById("userName"))
            document.getElementById("userName").textContent = user.name;

        if (document.getElementById("profileName"))
            document.getElementById("profileName").textContent = user.name;

        if (document.getElementById("profileEmail"))
            document.getElementById("profileEmail").textContent = user.email;

        if (document.getElementById("profilePhone"))
            document.getElementById("profilePhone").textContent = user.phone;

        if (user.emergencyContact) {

            if (document.getElementById("emergencyNameDisplay"))
                document.getElementById("emergencyNameDisplay").textContent =
                    user.emergencyContact.name;

            if (document.getElementById("emergencyPhoneDisplay"))
                document.getElementById("emergencyPhoneDisplay").textContent =
                    user.emergencyContact.phone;

        }

    }


    // ==========================
    // SOS
    // ==========================

    const sosButton = document.getElementById("sosButton");

    if (sosButton) {

        sosButton.addEventListener("click", () => {

            if (!user) {

                alert("Please login first.");

                return;

            }

            if (navigator.geolocation) {

                navigator.geolocation.getCurrentPosition(

                    async (position) => {

                        const response = await fetch("http://localhost:5000/api/sos", {

                            method: "POST",

                            headers: {

                                "Content-Type": "application/json"

                            },

                            body: JSON.stringify({

                                user,

                                latitude: position.coords.latitude,

                                longitude: position.coords.longitude,

                                time: new Date().toLocaleString()

                            })

                        });

                        const data = await response.json();

                        alert(data.message);

                    },

                    () => {

                        alert("Unable to get location.");

                    }

                );

            }

        });

    }


    // ==========================
    // LOGOUT
    // ==========================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", () => {

            localStorage.removeItem("safeHerUser");

            window.location.href = "login.html";

        });

    }

});
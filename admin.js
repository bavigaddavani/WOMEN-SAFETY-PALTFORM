console.log("Admin JS Loaded");

// ==========================
// LOAD USERS
// ==========================

async function loadUsers() {

    try {

        const response = await fetch("http://localhost:5000/api/users");

        const users = await response.json();

        document.getElementById("totalUsers").textContent = users.length;

        const table = document.getElementById("userTableBody");

        table.innerHTML = "";

        users.forEach(user => {

            table.innerHTML += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                </tr>
            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================
// LOAD SOS ALERTS
// ==========================

async function loadAlerts() {

    try {

        const response = await fetch("http://localhost:5000/api/sos");

        const alerts = await response.json();

        document.getElementById("totalAlerts").textContent = alerts.length;

        const table = document.getElementById("alertTableBody");

        table.innerHTML = "";

        alerts.forEach(alert => {

            table.innerHTML += `

                <tr>

                    <td>${alert.id}</td>

                    <td>${alert.user.name}</td>

                    <td>${alert.latitude}</td>

                    <td>${alert.longitude}</td>

                    <td>${alert.time}</td>

                    <td>${alert.status}</td>

                    <td>

                        <button
                            onclick="acceptAlert(${alert.id})">

                            Accept

                        </button>

                    </td>

                </tr>

            `;

        });

    }

    catch (error) {

        console.log(error);

    }

}

// ==========================
// ACCEPT ALERT
// ==========================

async function acceptAlert(id) {

    try {

        const response = await fetch(

            `http://localhost:5000/api/sos/${id}`,

            {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    status: "Accepted"

                })

            }

        );

        const data = await response.json();

        alert(data.message);

        loadAlerts();

    }

    catch (error) {

        console.log(error);

    }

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

// ==========================
// AUTO REFRESH
// ==========================

loadUsers();

loadAlerts();

setInterval(() => {

    loadUsers();

    loadAlerts();

}, 3000);
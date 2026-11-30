// Default Users (For Login)
const defaultUsers = [
    { name: "Admin", email: "admin@blood.in", password: "12345" }
];

if (!localStorage.getItem("users")) {
    localStorage.setItem("users", JSON.stringify(defaultUsers));
}

// Default Donors Data
const defaultDonors = [
    { name: "Rahul Sharma", group: "O+", city: "Delhi", phone: "9876543210" },
    { name: "Priya Patel", group: "A+", city: "Ahmedabad", phone: "9876543211" },
    { name: "Amit Verma", group: "B+", city: "Mumbai", phone: "9876543212" },
    { name: "Sneha Nair", group: "O-", city: "Bengaluru", phone: "9876543213" }
];

if (!localStorage.getItem("donors")) {
    localStorage.setItem("donors", JSON.stringify(defaultDonors));
}

// Initialize App
function initApp() {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const authSection = document.getElementById("authSection");
    const appPortal = document.getElementById("appPortal");

    if (isLoggedIn) {
        authSection.classList.add("hidden");
        appPortal.classList.remove("hidden");
        showModule("homeModule");
    } else {
        authSection.classList.remove("hidden");
        appPortal.classList.add("hidden");
        toggleAuthMode("login");
    }
}

// Switch Between Login and Register Forms
function toggleAuthMode(mode) {
    const loginBox = document.getElementById("loginBox");
    const signupBox = document.getElementById("signupBox");

    if (mode === "signup") {
        loginBox.classList.add("hidden");
        signupBox.classList.remove("hidden");
    } else {
        signupBox.classList.add("hidden");
        loginBox.classList.remove("hidden");
    }
}

// Register New User Account
function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById("regUserName").value.trim();
    const email = document.getElementById("regUserEmail").value.trim().toLowerCase();
    const password = document.getElementById("regUserPassword").value;

    const users = JSON.parse(localStorage.getItem("users"));
    const exists = users.some(u => u.email === email);

    if (exists) {
        alert("This email is already registered! Please login.");
        toggleAuthMode("login");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account registered successfully! Now login with your email and password.");
    event.target.reset();
    toggleAuthMode("login");
}

// Login Handler
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users"));
    const validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
        localStorage.setItem("isLoggedIn", "true");
        initApp();
    } else {
        alert("Invalid email or password! Register first if you do not have an account.");
    }
}

// Logout Handler
function logout() {
    localStorage.removeItem("isLoggedIn");
    initApp();
}

// Switch Between Portal Modules
function showModule(moduleId) {
    document.querySelectorAll(".module-section").forEach(section => {
        section.classList.add("hidden");
    });

    const target = document.getElementById(moduleId);
    if (target) {
        target.classList.remove("hidden");
    }

    if (moduleId === "findDonorModule") {
        displayDonors();
    }
}

// Register New Blood Donor
function registerDonor(event) {
    event.preventDefault();
    const donors = JSON.parse(localStorage.getItem("donors"));

    const newDonor = {
        name: document.getElementById("dName").value,
        group: document.getElementById("dGroup").value,
        city: document.getElementById("dCity").value,
        phone: document.getElementById("dPhone").value
    };

    donors.push(newDonor);
    localStorage.setItem("donors", JSON.stringify(donors));
    alert("Success! You have been registered as a blood donor."); 
    alert( "Thank You For Donate Blood")
    document.getElementById("regForm").reset();
}

// Find & Display Donors
function displayDonors() {
    const donors = JSON.parse(localStorage.getItem("donors"));
    const groupFilter = document.getElementById("searchGroup").value;
    const cityFilter = document.getElementById("searchCity").value.toLowerCase();
    const tbody = document.getElementById("donorList");

    tbody.innerHTML = "";

    const filtered = donors.filter(d => {
        return (groupFilter === "" || d.group === groupFilter) &&
               (cityFilter === "" || d.city.toLowerCase().includes(cityFilter));
    });
    filtered.forEach(d => {

    const donorIndex = donors.indexOf(d);

    tbody.innerHTML += `
        <tr>
            <td>${d.name}</td>
            <td><span class="badge">${d.group}</span></td>
            <td>${d.city}</td>
            <td>${d.phone}</td>

            <td>
                <button 
                    class="delete-btn"
                    onclick="deleteDonor(${donorIndex})">
                    Delete
                </button>
            </td>
        </tr>
    `;
});
}

// Delete Donor Function
function deleteDonor(index) {

    let donors = JSON.parse(
        localStorage.getItem("donors")
    ) || [];

    if (index < 0 || index >= donors.length) {
        return;
    }

    const donorName = donors[index].name;

    const confirmDelete = confirm(
        `Are you sure you want to delete ${donorName}?`
    );

    if (confirmDelete) {

        donors.splice(index, 1);

        localStorage.setItem(
            "donors",
            JSON.stringify(donors)
        );

        displayDonors();

        alert("Donor deleted successfully!");
    }
}
// Emergency Blood Request
function submitEmergency(event) {
    event.preventDefault();
    const pName = document.getElementById("pName").value;
    const pGroup = document.getElementById("pGroup").value;
    const hospital = document.getElementById("hospital").value;

    const alertBox = document.getElementById("emergencyFeed");
    alertBox.innerHTML = `
        <div class="card emergency-alert">
            <strong>URGENT REQUEST:</strong> Patient <b>${pName}</b> needs <b>${pGroup}</b> blood at <b>${hospital}</b>. Nearby donors and blood banks have been notified!
        </div>
    ` + alertBox.innerHTML;

    document.getElementById("emgForm").reset();
}
function forgotPassword(event) {
    event.preventDefault();

    const email = prompt("Enter your registered email address:");

    if (!email) {
        alert("Please enter your email address!");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address!");
        return;
    }

    alert("Password reset request submitted for: " + email);
}
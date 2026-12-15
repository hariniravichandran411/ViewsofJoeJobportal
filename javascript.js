
// DEMO ADMIN LOGIN
const adminUser = "admin";
const adminPass = "Joe@123";

// GET SAVED JOBS
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

let currentFilter = "All";

// SAVE JOBS
function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

// SAFE DISPLAY TEXT
function safeText(value) {
    return String(value || "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// OPEN LOGIN
function showLogin() {
    document.getElementById("loginBox").style.display = "block";
}

// CLOSE LOGIN
function closeLogin() {
    document.getElementById("loginBox").style.display = "none";
}

// ADMIN LOGIN
function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === adminUser && password === adminPass) {

        closeLogin();

        document.getElementById("adminDashboard").style.display = "block";

        renderAdminJobs();

        updateTotalJobs();

        document.getElementById("adminDashboard").scrollIntoView();

    } else {

        document.getElementById("loginMessage").innerText =
            "Invalid username or password";

    }

}

// LOGOUT
function logout() {

    document.getElementById("adminDashboard").style.display = "none";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

}

// ADD OR UPDATE JOB
document.getElementById("jobForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let id = document.getElementById("jobId").value;

    let link = document.getElementById("jobLink").value.trim();

    let job = {

        id: id || String(Date.now()),

        title: document.getElementById("jobTitle").value.trim(),

        company: document.getElementById("company").value.trim(),

        location: document.getElementById("location").value.trim(),

        experience: document.getElementById("experience").value,

        salary: document.getElementById("salary").value.trim(),

        category: document.getElementById("category").value,

        link: link,

        date: id
            ? jobs.find(item => item.id === id).date
            : new Date().toISOString()

    };

    try {

        const url = new URL(link);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid link");
        }

    } catch (error) {

        alert("Please enter a valid application link.");
        return;

    }

    if (id) {

        jobs = jobs.map(item =>
            item.id === id ? job : item
        );

        alert("Job updated successfully!");

    } else {

        jobs.unshift(job);

        alert("Job added successfully!");

    }

    saveJobs();

    this.reset();

    document.getElementById("jobId").value = "";

    renderJobs();

    renderAdminJobs();

    updateTotalJobs();

});

// DISPLAY JOBS ON WEBSITE
function renderJobs() {

    let search = document.getElementById("search").value.toLowerCase();

    let result = jobs.filter(job => {

        let textMatch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search) ||
            job.location.toLowerCase().includes(search);

        let filterMatch =
            currentFilter === "All" ||
            job.category === currentFilter ||
            job.experience === currentFilter;

        return textMatch && filterMatch;

    });

    let output = document.getElementById("jobList");

    if (result.length === 0) {

        output.innerHTML = "<p>No jobs available.</p>";

        return;

    }

    output.innerHTML = result.map(job => `

        <div class="job-card">

            <h3>${safeText(job.title)}</h3>

            <p><b>Company:</b> ${safeText(job.company)}</p>

            <p><b>Location:</b> ${safeText(job.location)}</p>

            <p><b>Experience:</b> ${safeText(job.experience)}</p>

            <p><b>Salary:</b> ${safeText(job.salary || "Not disclosed")}</p>

            <p><b>Category:</b> ${safeText(job.category)}</p>

            <a class="apply"
               href="${safeText(job.link)}"
               target="_blank"
               rel="noopener noreferrer">
               Apply Now
            </a>

        </div>

    `).join("");

}

// SEARCH JOBS
function searchJobs() {
    renderJobs();
}

// FILTER JOBS
function filterJobs(category) {

    currentFilter = category;

    renderJobs();

    document.getElementById("jobs").scrollIntoView();

}

// ADMIN JOB LIST
function renderAdminJobs() {

    let output = document.getElementById("adminJobs");

    if (jobs.length === 0) {

        output.innerHTML = "<p>No jobs added yet.</p>";

        return;

    }

    output.innerHTML = jobs.map(job => `

        <div class="admin-job">

            <h3>${safeText(job.title)}</h3>

            <p>${safeText(job.company)} - ${safeText(job.location)}</p>

            <button onclick="editJob('${safeText(job.id)}')">
                Edit
            </button>

            <button onclick="deleteJob('${safeText(job.id)}')">
                Delete
            </button>

        </div>

    `).join("");

}

// EDIT JOB
function editJob(id) {

    let job = jobs.find(item => item.id === id);

    if (!job) return;

    document.getElementById("jobId").value = job.id;

    document.getElementById("jobTitle").value = job.title;

    document.getElementById("company").value = job.company;

    document.getElementById("location").value = job.location;

    document.getElementById("experience").value = job.experience;

    document.getElementById("salary").value = job.salary;

    document.getElementById("category").value = job.category;

    document.getElementById("jobLink").value = job.link;

    document.getElementById("jobForm").scrollIntoView();

}

// DELETE JOB
function deleteJob(id) {

    if (confirm("Do you want to delete this job?")) {

        jobs = jobs.filter(item => item.id !== id);

        saveJobs();

        renderJobs();

        renderAdminJobs();

        updateTotalJobs();

    }

}

// TOTAL JOB COUNT
function updateTotalJobs() {

    document.getElementById("totalJobs").innerText = jobs.length;

}

// DISPLAY SAVED JOBS WHEN PAGE LOADS
renderJobs();

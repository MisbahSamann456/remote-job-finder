/* ===============================
   ELEMENT SELECTORS
================================= */

const loader = document.getElementById("loader");
const app = document.getElementById("app");
const jobsContainer = document.getElementById("jobsContainer");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");
const categoryFilter = document.getElementById("categoryFilter");
const salaryFilter = document.getElementById("salaryFilter");
const pagination = document.getElementById("pagination");

/* ===============================
   GLOBAL VARIABLES
================================= */

let allJobs = [];
let filteredJobs = [];
let currentPage = 1;
const jobsPerPage = 6;

/* ===============================
   GSAP LOADER ANIMATION
================================= */

function animateLoader() {
    const bars = document.querySelectorAll(".wave span");

    gsap.fromTo(
        bars,
        { height: 40 },
        {
            height: 80,
            duration: 0.6,
            repeat: -1,
            yoyo: true,
            stagger: 0.1,
            ease: "power1.inOut"
        }
    );

    gsap.from(".loader-title", {
        opacity: 0,
        y: -20,
        duration: 1
    });
}

animateLoader();

/* ===============================
   WAIT 6 SECONDS THEN LOAD APP
================================= */

window.addEventListener("load", () => {
    setTimeout(() => {
        gsap.to("#loader", {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                loader.style.display = "none";
                app.classList.remove("hidden");
                fetchJobs();
            }
        });
    }, 6000);
});

/* ===============================
   FETCH JOBS FROM API
================================= */

async function fetchJobs() {
    try {
        const response = await fetch("https://remotive.com/api/remote-jobs");
        const data = await response.json();

        allJobs = data.jobs;
        filteredJobs = [...allJobs];

        populateCategories();
        updateDisplay();

    } catch (error) {
        jobsContainer.innerHTML = "<p>❌ Failed to load jobs.</p>";
        console.error(error);
    }
}

/* ===============================
   POPULATE CATEGORY DROPDOWN
================================= */

function populateCategories() {
    const uniqueCategories = [...new Set(allJobs.map(job => job.category))];

    uniqueCategories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

/* ===============================
   SALARY PARSER (FIXED)
================================= */

function extractSalary(salaryText) {
    if (!salaryText || salaryText.toLowerCase().includes("not")) {
        return null;
    }

    // Remove commas (100,000 → 100000)
    salaryText = salaryText.replace(/,/g, "");

    // Match numbers with optional decimal and optional k
    const matches = salaryText.match(/\d+(\.\d+)?k?/gi);
    if (!matches) return null;

    const values = matches.map(value => {
        value = value.toLowerCase();

        if (value.includes("k")) {
            return parseFloat(value) * 1000;
        }

        return parseFloat(value);
    });

    return Math.max(...values);
}

/* ===============================
   APPLY ALL FILTERS
================================= */

function applyFilters() {

    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedSalary = salaryFilter.value;

    filteredJobs = allJobs.filter(job => {

        // SEARCH MATCH
        const matchesSearch =
            job.title.toLowerCase().includes(searchTerm) ||
            job.company_name.toLowerCase().includes(searchTerm);

        // CATEGORY MATCH
        const matchesCategory =
            selectedCategory === "" || job.category === selectedCategory;

        // SALARY MATCH
        const salaryNumber = extractSalary(job.salary);

        const matchesSalary =
            selectedSalary === "" ||
            (salaryNumber !== null &&
             salaryNumber >= parseInt(selectedSalary));

        return matchesSearch && matchesCategory && matchesSalary;
    });

    currentPage = 1;
    updateDisplay();
}

/* ===============================
   DISPLAY JOBS (WITH PAGINATION)
================================= */

function displayJobs() {

    jobsContainer.innerHTML = "";

    if (filteredJobs.length === 0) {
        jobsContainer.innerHTML = "<p>No jobs found.</p>";
        pagination.innerHTML = "";
        return;
    }

    const start = (currentPage - 1) * jobsPerPage;
    const end = start + jobsPerPage;
    const jobsToShow = filteredJobs.slice(start, end);

    jobsToShow.forEach(job => {

        const card = document.createElement("div");
        card.classList.add("job-card");

        card.innerHTML = `
            <a href="${job.url}" target="_blank">${job.title}</a>
            <p><strong>Company:</strong> ${job.company_name}</p>
            <p><strong>Category:</strong> ${job.category}</p>
            <p><strong>Salary:</strong> ${job.salary || "Not specified"}</p>
        `;

        jobsContainer.appendChild(card);
    });
}

/* ===============================
   PAGINATION LOGIC
================================= */

function setupPagination() {

    pagination.innerHTML = "";

    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {

        const btn = document.createElement("button");
        btn.classList.add("page-btn");
        btn.textContent = i;

        if (i === currentPage) {
            btn.classList.add("active");
        }

        btn.addEventListener("click", () => {
            currentPage = i;
            displayJobs();
            setupPagination();
        });

        pagination.appendChild(btn);
    }
}

/* ===============================
   UPDATE DISPLAY
================================= */

function updateDisplay() {
    displayJobs();
    setupPagination();
}

/* ===============================
   EVENT LISTENERS
================================= */

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
salaryFilter.addEventListener("change", applyFilters);

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeToggle.textContent =
        document.body.classList.contains("light") ? "🌞" : "🌙";
});

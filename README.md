# 💼 Remote Job Finder

A responsive and interactive **Remote Job Finder web application** that fetches real-time remote job listings from an external API and allows users to search, filter, and browse available opportunities.

## 🚀 Features

* 🔍 **Job Search** — Search jobs by job title or company name.
* 📂 **Category Filter** — Filter jobs based on their category.
* 💰 **Salary Filter** — Find jobs based on minimum salary ranges such as 50k+, 100k+, and 150k+.
* 📄 **Pagination** — Displays jobs in pages with 6 jobs per page.
* 🌙 **Dark/Light Mode** — Toggle between dark and light themes.
* ✨ **Animated Loading Screen** — Interactive loader animation built using GSAP.
* 🔗 **Job Application Links** — Click a job title to open the original job listing.
* 📡 **API Integration** — Retrieves remote job data dynamically from the Remotive API.
* 📱 **Responsive Layout** — Controls automatically adapt to different screen sizes.

## 🛠️ Technologies Used

* **HTML5** — Application structure
* **CSS3** — Styling, responsive layout, themes, and animations
* **JavaScript (ES6+)** — API integration, filtering, searching, pagination, and DOM manipulation
* **GSAP** — Loading screen animations
* **Remotive API** — Remote job listing data

## 📁 Project Structure

```text
remote-job-finder/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    └── script.js
```

## ⚙️ How It Works

### 1. Fetch Job Data

When the application loads, JavaScript sends a request to the Remotive API:

```javascript
fetch("https://remotive.com/api/remote-jobs")
```

The returned job data is stored and displayed dynamically on the page.

### 2. Search Jobs

Users can search using:

* Job title
* Company name

The application filters the available jobs instantly as the user types.

### 3. Filter by Category

The category dropdown is automatically populated using the unique categories received from the API.

### 4. Filter by Salary

The application extracts numerical salary values from salary descriptions and allows users to filter jobs using minimum salary thresholds:

* 50k+
* 100k+
* 150k+

Jobs without a specified salary are excluded when a salary filter is selected.

### 5. Pagination

Only **6 jobs are displayed per page** to keep the interface clean and manageable.

### 6. Theme Switching

Users can switch between:

* 🌙 Dark Mode
* 🌞 Light Mode

CSS variables are used to dynamically change the application's colors.

## ✨ Loading Animation

The project includes a custom loading screen created with **GSAP**.

The loader contains animated bars that continuously move using GSAP's animation and stagger effects.

After the initial loading period, the loader fades away and the job finder application becomes visible.

## 🖥️ Getting Started

### Prerequisites

You only need:

* A modern web browser
* Internet connection for retrieving job data from the API

### Installation

Clone the repository:

```bash
git clone https://github.com/MisbahSamann456/remote-job-finder.git
```

Navigate into the project:

```bash
cd remote-job-finder
```

Open `index.html` in your browser.

No backend server or package installation is required.

## 📸 Project Preview

The application provides a simple dashboard containing:

* Remote job listings
* Search functionality
* Category filtering
* Salary filtering
* Dark/light theme toggle
* Pagination controls

## 🎯 Project Objective

The goal of this project was to build a practical frontend application that demonstrates how to:

* Work with a third-party REST API
* Fetch and process asynchronous data
* Manipulate the DOM dynamically
* Implement search and filtering functionality
* Build pagination from scratch
* Create interactive UI features
* Work with external JavaScript libraries
* Design a responsive user interface

## 🔮 Future Improvements

Some possible improvements for future versions include:

* ⭐ Save/favorite jobs
* 🔖 Bookmark jobs using Local Storage
* 📍 Filter by location and country
* 🏢 Filter by company
* 💼 Filter by employment type
* 🔎 Advanced multi-filter search
* 📊 Job statistics and analytics
* 📱 Improved mobile UI
* ⚡ Skeleton loading instead of a fixed loading duration
* 💾 Persist theme and filter preferences using Local Storage
* 🔐 User accounts and personalized job recommendations

## 👩‍💻 Author

**Misbah Samann**

GitHub: [MisbahSamann456](https://github.com/MisbahSamann456)

## 📄 License

This project is created for educational and portfolio purposes.

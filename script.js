function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

const jobs = [
    { title: "Software Developer", company: "TCS", salary: "₹4 LPA" },
    { title: "Web Developer", company: "Infosys", salary: "₹3.5 LPA" },
    { title: "Data Analyst", company: "Wipro", salary: "₹5 LPA" },

];

const jobContainer = document.getElementById("jobContainer");

if (jobContainer) {
    jobs.forEach(job => {
        const card = document.createElement("div");
        card.classList.add("job-card");
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p>Company: ${job.company}</p>
            <p>Salary: ${job.salary}</p>
            <a href="apply.html"><button class="btn">Apply</button></a>
        `;
        jobContainer.appendChild(card);
    });
}

const appForm = document.getElementById("applicationForm");

if (appForm) {
    appForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        if (name === "" || email === "") {
            document.getElementById("formMessage").textContent = "Please fill all fields!";
            return;
        }

        localStorage.setItem("applicantName", name);
        document.getElementById("formMessage").textContent = "Application Submitted Successfully!";
        appForm.reset();
    });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        document.getElementById("contactMsg").textContent = "Message Sent Successfully!";
        contactForm.reset();
    });
}
// Show selected company in apply page
const params = new URLSearchParams(window.location.search);
const company = params.get("company");

if (company) {
    const title = document.getElementById("companyTitle");
    if (title) {
        title.textContent = "Apply for " + company;
    }
}
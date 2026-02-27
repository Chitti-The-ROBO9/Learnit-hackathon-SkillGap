// =======================
// Career Data (Weighted)
// =======================

const careerPaths = {

    "Software Developer": {
        "Data Structures": 3,
        "Algorithms": 3,
        "OOP": 2,
        "JavaScript": 2,
        "HTML": 1,
        "CSS": 1,
        "Git": 1
    },

    "Full Stack Developer": {
        "JavaScript": 3,
        "React": 2,
        "Node.js": 2,
        "Database": 2,
        "REST API": 2,
        "HTML": 1,
        "CSS": 1,
        "Git": 1
    },

    "AI / ML Engineer": {
        "Python": 3,
        "Machine Learning": 3,
        "Statistics": 2,
        "Linear Algebra": 2,
        "Data Structures": 1,
        "TensorFlow": 2
    },

    "Data Scientist": {
        "Python": 3,
        "Statistics": 3,
        "SQL": 2,
        "Pandas": 2,
        "Data Visualization": 2,
        "Machine Learning": 2
    },

    "Cloud Engineer": {
        "Linux": 3,
        "Networking Basics": 2,
        "AWS": 3,
        "Docker": 2,
        "Python": 1,
        "CI/CD": 2
    },

    "DevOps Engineer": {
        "Linux": 3,
        "Docker": 2,
        "Kubernetes": 3,
        "CI/CD": 3,
        "Git": 1,
        "Shell Scripting": 2
    }

};

// =======================
// Roadmap Suggestions
// =======================

const roadmaps = {

    "Software Developer":
        "Master Data Structures & Algorithms, build real-world applications, and contribute to open-source projects.",

    "Full Stack Developer":
        "Strengthen frontend fundamentals, learn backend with Node.js, connect databases, and deploy full projects.",

    "AI / ML Engineer":
        "Deepen Python skills, study ML algorithms, work on datasets, and build model-based projects.",

    "Data Scientist":
        "Focus on statistics, SQL, data cleaning, visualization, and build end-to-end data projects.",

    "Cloud Engineer":
        "Learn Linux basics, understand networking, practice AWS deployments, and containerization with Docker.",

    "DevOps Engineer":
        "Master Linux & Git, automate workflows, learn CI/CD pipelines, and practice container orchestration."
};

// =======================
// Load Skills as Checkboxes
// =======================

function loadSkills() {

    let selectedCareer = document.getElementById("career").value;
    let skillsContainer = document.getElementById("skillsContainer");

    skillsContainer.innerHTML = "";

    Object.keys(careerPaths[selectedCareer]).forEach(skill => {

        let checkbox = `
            <label>
                <input type="checkbox" value="${skill}">
                ${skill}
            </label>
        `;

        skillsContainer.innerHTML += checkbox;
    });
}

// =======================
// Analyze Skills (Weighted)
// =======================

function analyzeSkills() {

    let selectedCareer = document.getElementById("career").value;

    let checkboxes = document.querySelectorAll("#skillsContainer input:checked");
    let userSkills = Array.from(checkboxes).map(cb => cb.value.toLowerCase());

    let requiredSkills = careerPaths[selectedCareer];

    let totalWeight = 0;
    let achievedWeight = 0;

    Object.keys(requiredSkills).forEach(skill => {

        totalWeight += requiredSkills[skill];

        if (userSkills.includes(skill.toLowerCase())) {
            achievedWeight += requiredSkills[skill];
        }

    });

    let readinessScore = (achievedWeight / totalWeight) * 100;

let criticalSkills = [];
let importantSkills = [];
let supportingSkills = [];

Object.keys(requiredSkills).forEach(skill => {

    if (!userSkills.includes(skill.toLowerCase())) {

        let weight = requiredSkills[skill];

        if (weight === 3) {
            criticalSkills.push(skill);
        } else if (weight === 2) {
            importantSkills.push(skill);
        } else {
            supportingSkills.push(skill);
        }
    }

});

    let level;
    if (readinessScore >= 75) {
        level = "Job Ready 🚀";
    } else if (readinessScore >= 50) {
        level = "Intermediate ⚡";
    } else {
        level = "Beginner 🌱";
    }

    let resultHTML = `
        <div class="result-card">
            <div class="score">Readiness Score: ${readinessScore.toFixed(2)}%</div>
            
            <div class="progress-container">
                <div class="progress-bar" style="width: ${readinessScore}%"></div>
            </div>

            <div class="level">Level: ${level}</div>
            <canvas id="skillChart" style="margin-top:20px;"></canvas>
            <div><strong>🔴 Critical Skills:</strong></div>
                ${criticalSkills.map(skill => `<span class="badge">${skill}</span>`).join("") || "None 🎉"}

            <div style="margin-top:10px;"><strong>🟡 Important Skills:</strong></div>
                ${importantSkills.map(skill => `<span class="badge">${skill}</span>`).join("") || "None 🎉"}

            <div style="margin-top:10px;"><strong>🟢 Supporting Skills:</strong></div>
                ${supportingSkills.map(skill => `<span class="badge">${skill}</span>`).join("") || "None 🎉"}

            <div class="roadmap">
            <strong>🚀 Suggested Next 3 Steps:</strong><br>
                ${criticalSkills.slice(0,3).map((skill, index) => 
            `${index + 1}. Learn ${skill}<br>`
            ).join("")}
            </div>
        </div>
    `;

    document.getElementById("result").innerHTML = resultHTML;
    let ctx = document.getElementById("skillChart").getContext("2d");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: Object.keys(requiredSkills),
        datasets: [{
            label: "Skill Importance",
            data: Object.values(requiredSkills),
        },
        {
            label: "Your Skills",
            data: Object.keys(requiredSkills).map(skill =>
                userSkills.includes(skill.toLowerCase()) ? requiredSkills[skill] : 0
            )
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 3
            }
        }
    }
});
}

// =======================
// Event Listeners
// =======================

document.getElementById("career").addEventListener("change", loadSkills);
window.onload = loadSkills;
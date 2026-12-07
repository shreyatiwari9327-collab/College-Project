const roadmaps = {
  software: {
    title: "💻 Software Developer (SDE)",
    desc: "Build scalable web apps, mobile apps, and backend systems.",
    skills: "C++ / Java / Python, DSA, HTML/CSS/JS, React, Node.js, SQL, Git",
    plan: "2nd Year: DSA + Web Dev | 3rd Year: Internships + 2 Major Projects | 4th Year: LeetCode + System Design",
    salary: "₹6 LPA – ₹25+ LPA (Freshers)"
  },
  data: {
    title: "📊 Data Scientist / AI-ML Engineer",
    desc: "Analyze data and build machine learning models to solve business problems.",
    skills: "Python, Pandas, NumPy, SQL, Machine Learning, Deep Learning, Statistics",
    plan: "2nd Year: Python & Math | 3rd Year: Kaggle Competitions + ML Projects | 4th Year: Research Paper / Internship",
    salary: "₹7 LPA – ₹22 LPA (Freshers)"
  },
  uiux: {
    title: "🎨 UI/UX Designer",
    desc: "Design user-friendly interfaces and smooth digital experiences.",
    skills: "Figma, Adobe XD, Wireframing, Prototyping, User Research, Basic HTML/CSS",
    plan: "2nd Year: Learn Figma | 3rd Year: Redesign 3-4 Apps for Portfolio (Behance/Dribbble) | 4th Year: Design Internships",
    salary: "₹4.5 LPA – ₹14 LPA (Freshers)"
  },
  cyber: {
    title: "🔐 Cyber Security Analyst",
    desc: "Protect networks, servers, and applications from cyber attacks.",
    skills: "Linux, Computer Networks, Python/Bash, Ethical Hacking, OWASP, SIEM Tools",
    plan: "2nd Year: Networking & Linux | 3rd Year: TryHackMe / HackTheBox + CEH Prep | 4th Year: Bug Bounty / Security Internships",
    salary: "₹5 LPA – ₹18 LPA (Freshers)"
  }
};

function openRoadmap(careerKey) {
  const data = roadmaps[careerKey];
  if (!data) return;
  document.getElementById("modalTitle").innerText = data.title;
  document.getElementById("modalDesc").innerText = data.desc;
  document.getElementById("modalDetails").innerHTML = `
    <p><strong>🛠 Required Skills:</strong> ${data.skills}</p><br>
    <p><strong>📅 B.Tech Action Plan:</strong> ${data.plan}</p><br>
    <p><strong>💰 Average Package:</strong> ${data.salary}</p>
  `;
  document.getElementById("roadmapModal").style.display = "block";
}

function closeRoadmap() {
  document.getElementById("roadmapModal").style.display = "none";
}

// Branch Filter Function
function filterCareers(category) {
  const cards = document.querySelectorAll(".card");
  const buttons = document.querySelectorAll(".filter-btn");
  
  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  cards.forEach(card => {
    if (category === "all" || card.getAttribute("data-category") === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
function suggestCareer() {
  let branch = document.getElementById("branch").value;
  let interest = document.getElementById("interest").value;
  let resultBox = document.getElementById("result");

  if (branch === "" || interest === "") {
    resultBox.innerHTML = "⚠️ Please select both your branch and interest!";
    return;
  }

  let map = {
    coding: { name: "Software Developer (SDE)", key: "software" },
    data: { name: "AI / Data Science Engineer", key: "data" },
    security: { name: "Cyber Security Expert", key: "cyber" },
    creative: { name: "UI/UX & Product Designer", key: "uiux" },
    business: { name: "Product / Business Manager", key: "business" }
  };

  let match = map[interest];
  resultBox.innerHTML = `
    <p style="font-size: 18px; color: #1e40af;">🎯 Best Match (${branch.toUpperCase()}): ${match.name}</p>
    <button onclick="openRoadmap('${match.key}')" style="margin-top: 10px; padding: 8px 16px; cursor: pointer;">
      View Full B.Tech Roadmap →
    </button>
  `;
}
// Placement Checklist with LocalStorage
function saveChecklist() {
  const checks = document.querySelectorAll(".prep-check");
  let completed = 0;
  checks.forEach(chk => {
    localStorage.setItem(chk.id, chk.checked);
    if (chk.checked) completed++;
  });
  let percent = Math.round((completed / checks.length) * 100);
  document.getElementById("progressText").innerText = `Progress: ${percent}% Ready`;
}

window.onload = function() {
  const checks = document.querySelectorAll(".prep-check");
  if (checks.length > 0) {
    checks.forEach(chk => {
      chk.checked = localStorage.getItem(chk.id) === "true";
    });
    saveChecklist();
  }
};
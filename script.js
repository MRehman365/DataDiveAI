// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger) {
  hamburger.addEventListener('click', function(e) {
    e.preventDefault();
    mobileMenu.classList.toggle('active');
  });

  // Close menu when a link is clicked
  const mobileMenuLinks = mobileMenu.querySelectorAll('a');
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
    });
  });
}

// Active Navigation Link Highlighting
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
const sections = document.querySelectorAll('section[id], div[id]');

function setActiveLink() {
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= sectionTop - 200) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);

// Smooth scroll for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setActiveLink();
      }
    }
  });
});

// Tab data with questions and answers
const tabsData = {
  0: {
    title: "Reputation Management",
    questions: [
      "💬 What are people saying about EY's workplace culture?",
      "💬 Show me recent sentiment trends for Ernst & Young",
      "💬 What are the main concerns mentioned in EY discussions?",
      "💬 How does EY's reputation compare to competitors?",
      "💬 What are the most discussed topics about EY this week?"
    ],
    answers: [
      "Employees generally praise EY for its learning opportunities, global exposure, and professional growth, though some mention long working hours during peak seasons.",
      "Recent sentiment shows a balanced mix of positive and neutral discussions, with leadership initiatives and workplace flexibility being highlighted.",
      "Common concerns include workload pressure, work-life balance, and project deadlines, especially during audit cycles.",
      "EY is often compared favorably in terms of innovation and culture, while competitors may lead in compensation or benefits.",
      "This week, discussions focus on hybrid work policies, leadership announcements, and employee career development."
    ]
  },
  1: {
    title: "SmartSearch: B2B Sales",
    questions: [
      "💬 What are the top pain points for B2B sales teams?",
      "💬 How are companies approaching lead generation in 2026?",
      "💬 What sales tools are trending in the market?",
      "💬 How is AI impacting B2B sales strategies?",
      "💬 What are the biggest challenges in enterprise sales?"
    ],
    answers: [
      "B2B sales teams struggle most with lead qualification, long sales cycles, and customer retention. Many are seeking solutions to streamline their processes.",
      "Companies are increasingly using AI-powered tools for personalization and targeting. Intent data and account-based marketing are gaining traction.",
      "Popular tools include CRM platforms, AI chatbots, predictive analytics, and social selling platforms. Integration and automation are key focus areas.",
      "AI is transforming lead scoring, sales forecasting, and customer insights. Companies using AI report higher conversion rates and shorter sales cycles.",
      "Enterprise sales face challenges with multiple stakeholders, longer decision-making processes, and higher customer expectations for personalization."
    ]
  },
  2: {
    title: "Industry Report: Top 100 PR Firms",
    questions: [
      "💬 What are the leading PR firm trends?",
      "💬 How are top PR firms using AI and technology?",
      "💬 What services are most in-demand from PR firms?",
      "💬 How has media coverage changed in 2026?",
      "💬 What are the growth areas in the PR industry?"
    ],
    answers: [
      "Top PR firms are consolidating and expanding into full-service marketing and digital communications. Many are also opening specialized divisions for crisis management and influencer relations.",
      "Leading firms are integrating AI for media monitoring, sentiment analysis, and campaign optimization. Tech adoption is a key differentiator among top players.",
      "Crisis management, brand reputation, digital communications, and influencer partnerships are high-demand services. Companies seek data-driven storytelling and measurement.",
      "Media landscape is fragmented with more channels but less traditional coverage. Earned, owned, and paid media are becoming more integrated in successful campaigns.",
      "Growth areas include social listening, corporate purpose communication, ESG reporting, and integrated digital strategies that combine PR with marketing and sales."
    ]
  }
};

const chat = document.getElementById("chat");
const questionsContainer = document.querySelector(".questions");
const inputField = document.querySelector(".input-box input");
const sendButton = document.querySelector(".input-box button");
const cardTitle = document.querySelector(".card h3");
const cardHint = document.querySelector(".card .hint");
let currentTabIndex = 0;

// Initialize tabs
document.querySelectorAll(".tab").forEach((tab, index) => {
  tab.addEventListener("click", function() {
    switchTab(index);
  });
});

// Tab switching function
function switchTab(index) {
  currentTabIndex = index;
  
  // Update active tab styling
  document.querySelectorAll(".tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === index);
  });

  // Update card title and hint
  cardTitle.innerText = tabsData[index].title;
  cardHint.innerText = "Try asking one of these questions or type your own below";

  // Clear chat
  chat.innerHTML = "";

  // Recreate questions
  questionsContainer.innerHTML = "";
  tabsData[index].questions.forEach((question, qIndex) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";
    questionDiv.innerText = question;
    questionDiv.onclick = () => showAnswer(index, qIndex);
    questionsContainer.appendChild(questionDiv);
  });

  // Enable input field
  inputField.disabled = false;
  inputField.value = "";
}

// Show answer function
function showAnswer(tabIndex, questionIndex) {
  const question = tabsData[tabIndex].questions[questionIndex];
  const answer = tabsData[tabIndex].answers[questionIndex];

  chat.innerHTML = "";

  // Hide questions
  questionsContainer.style.display = "none";

  const userMsg = document.createElement("div");
  userMsg.className = "msg user";
  userMsg.innerText = question;

  const aiMsg = document.createElement("div");
  aiMsg.className = "msg ai";
  aiMsg.innerText = answer;

  chat.appendChild(userMsg);
  setTimeout(() => chat.appendChild(aiMsg), 400);
}

// Handle custom question input
sendButton.addEventListener("click", sendCustomQuestion);
inputField.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendCustomQuestion();
  }
});

function sendCustomQuestion() {
  const customQuestion = inputField.value.trim();
  
  if (customQuestion === "") return;

  chat.innerHTML = "";
  questionsContainer.style.display = "none";

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "msg user";
  userMsg.innerText = customQuestion;

  // AI response (simulated)
  const aiMsg = document.createElement("div");
  aiMsg.className = "msg ai";
  aiMsg.innerText = "Thank you for your question! Based on our real-time social intelligence analysis: " + customQuestion + "\n\nThis demo provides a simulated response. The real product would analyze live data across all social platforms and provide detailed insights.";

  chat.appendChild(userMsg);
  setTimeout(() => chat.appendChild(aiMsg), 400);

  // Clear input
  inputField.value = "";
}

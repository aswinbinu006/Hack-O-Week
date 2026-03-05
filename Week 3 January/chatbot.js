/**
 * FAQ Data and Synonym Mapping Configuration
 */
const FAQ_DATA = {
    fees: {
        answer: "For SIT Nagpur (2023-24), the B.Tech academic fee is ₹2,80,000 (including ₹20,000 deposit). Nagpur Domicile students get a 15% concession, reducing it to ₹2,41,000. Hostel and mess fees are separate.",
        keywords: ["fee", "fees", "tuition", "payment", "charges", "cost", "installment", "amount", "price", "dues", "financial", "bill", "pay", "expensive", "cheap", "expenditure", "nagpur", "domicile", "concession", "money", "paid"]
    },
    admission: {
        answer: "Admission to SIT Nagpur is through SITEEE, JEE (Main), or State Entrance Exams. You need 10+2 with Physics and Maths (min 45% marks). The process involves online registration, document upload, and merit ranking.",
        keywords: ["admission", "admissions", "apply", "applying", "registration", "enrollment", "criteria", "process", "joining", "entry", "register", "application", "join", "college", "university", "institute", "form", "entrance", "seat", "intake", "siteee", "jee", "qualify", "eligibility", "how"]
    },
    courses: {
        answer: "SIT Nagpur offers B.Tech programs in Computer Science, AI & ML, IoT, and Data Science, along with various Ph.D. research areas.",
        keywords: ["course", "courses", "degrees", "programs", "subjects", "curriculum", "syllabus", "major", "specialization", "study", "department", "stream", "branch", "degree", "btech", "phd", "cse", "specialization", "aiml", "iot", "branch"]
    },
    contact: {
        answer: "Visit the official sitnagpur.edu.in portal for latest contact details. You can reach the campus office for direct inquiries regarding 2025-26 admissions.",
        keywords: ["contact", "phone", "email", "address", "location", "office", "helpdesk", "reach", "number", "call", "map", "mail", "talk", "support", "visit", "website", "who", "where"]
    },
    timings: {
        answer: "Academic hours are generally 9 AM to 5 PM. The library and lab facilities have extended hours for students.",
        keywords: ["timings", "hours", "schedule", "opening", "closing", "when", "time", "duration", "days", "open", "close", "holiday"]
    },
    hostel: {
        answer: "SIT Nagpur provides well-furnished separate hostels for boys and girls. It is mandatory for first-year students (non-Nagpur residents). Mess facilities are included.",
        keywords: ["hostel", "hostels", "accommodation", "dorm", "dorms", "residence", "staying", "room", "lodging", "housing", "beds", "mess", "stay", "live", "pg", "boys", "girls", "facility", "dormitory", "dormitary", "residing"]
    },
    placements: {
        answer: "SIT Nagpur placements are strong, with the highest CTC reaching ₹15 LPA in 2025. Top recruiters include Amazon, Microsoft, Google, TCS, and Accenture.",
        keywords: ["placement", "placements", "jobs", "careers", "recruitment", "companies", "hire", "salary", "internship", "package", "hiring", "work", "job", "ctc", "lpa", "recruiter", "amazon", "tcs", "career", "placed"]
    },
    exams: {
        answer: "SITEEE is the primary entrance exam, but JEE Main and MHT-CET are also considered. Internal exams follow the Symbiosis International University calendar.",
        keywords: ["exam", "exams", "tests", "finals", "assessment", "midterm", "results", "grading", "evaluation", "paper", "test", "result", "schedule", "siteee", "jee", "cet", "marks", "score"]
    },
    library: {
        answer: "The SIT Nagpur Central Library is well-equipped with vast physical collections and access to digital research journals.",
        keywords: ["library", "books", "reading", "resource", "journals", "borrow", "study", "shelf", "digital", "book", "read", "scholar"]
    },
    transport: {
        answer: "Transport facilities are available for students and staff. Details on routes and bus passes can be obtained from the admin office.",
        keywords: ["transport", "bus", "shuttle", "commute", "travel", "ride", "parking", "van", "pickup", "route", "vehicle", "car"]
    },
    faculty: {
        answer: "The faculty at SIT Nagpur includes experienced educators and research scholars focused on innovation and industry-ready engineering education.",
        keywords: ["faculty", "teachers", "professors", "staff", "instructors", "mentors", "guides", "dean", "lecturer", "teach", "prof", "sir", "madam", "researcher", "scholar"]
    },
    scholarship: {
        answer: "Merit-based scholarships and government-aided financial schemes are available for eligible students at SIT Nagpur.",
        keywords: ["scholarship", "scholarships", "aid", "grant", "funding", "waiver", "assistance", "stipend", "help", "money", "free", "discount", "merit", "concession"]
    },
    events: {
        answer: "SIT Nagpur hosts cultural fests ('Aurora'), technical symposiums, hackathons, and industry-expert guest lectures.",
        keywords: ["events", "fest", "celebration", "festival", "activity", "cultural", "symposium", "workshop", "seminar", "party", "function", "gathering", "aurora", "hackathon", "activities"]
    },
    sports: {
        answer: "The campus has a gym with trainers, and facilities for football, cricket, basketball, and various indoor sports.",
        keywords: ["sports", "gym", "exercise", "matches", "games", "athletic", "football", "cricket", "basketball", "workout", "play", "field", "ground", "fitness", "trainer"]
    },
    canteen: {
        answer: "The campus cafeteria provides various meal options and snacks for students throughout the day.",
        keywords: ["food", "canteen", "cafeteria", "snacks", "lunch", "dining", "meal", "hunger", "eat", "menu", "hungry", "breakfast", "dinner", "mess", "hunger"]
    }
};

const STOPWORDS = new Set(["i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your", "yours", "yourself", "yourselves", "he", "him", "his", "himself", "she", "her", "hers", "herself", "it", "its", "itself", "they", "them", "their", "theirs", "themselves", "what", "which", "who", "whom", "this", "that", "these", "those", "am", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "and", "but", "if", "or", "because", "as", "until", "while", "of", "at", "by", "for", "with", "about", "against", "between", "into", "through", "during", "before", "after", "above", "below", "to", "from", "up", "down", "in", "out", "on", "off", "over", "under", "again", "further", "then", "once", "here", "there", "when", "where", "why", "how", "all", "any", "both", "each", "few", "more", "most", "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very", "s", "t", "can", "will", "just", "don", "should", "now", "please", "tell", "give", "want", "info", "information", "details", "help", "know"]);

/**
 * Chatbot Module
 */
class FAQChatbot {
    constructor(data) {
        this.data = data;
    }

    /**
     * Clean and tokenize input string
     */
    preprocess(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, '') // remove punctuation
            .split(/\s+/)
            .filter(word => word && !STOPWORDS.has(word));
    }

    /**
     * Find the best category for the query
     */
    findResponse(query) {
        const tokens = this.preprocess(query);
        if (tokens.length === 0) return "I'm sorry, could you please rephrase that more specifically?";

        let bestCategory = null;
        let highestScore = 0;

        for (const [category, content] of Object.entries(this.data)) {
            let score = 0;

            // Check for keyword matches
            tokens.forEach(token => {
                if (content.keywords.includes(token)) {
                    score += 1;
                }
                // Bonus for exact category match
                if (token === category) {
                    score += 2;
                }
            });

            if (score > highestScore) {
                highestScore = score;
                bestCategory = category;
            }
        }

        if (highestScore > 0) {
            return this.data[bestCategory].answer;
        }

        return "I'm not exactly sure about that. Could you try asking about admissions, fees, timings, or hostel facilities?";
    }
}

// UI Implementation
const bot = new FAQChatbot(FAQ_DATA);
const chatForm = document.getElementById('chatForm');
const userInput = document.getElementById('userInput');
const messagesArea = document.getElementById('messagesArea');
const typingIndicator = document.getElementById('typingIndicator');

function addMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${type}-message`;
    msgDiv.textContent = text;
    messagesArea.appendChild(msgDiv);
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

function handleBotResponse(query) {
    typingIndicator.style.display = 'block';

    // Artificial delay for realism
    setTimeout(() => {
        const response = bot.findResponse(query);
        typingIndicator.style.display = 'none';
        addMessage(response, 'bot');
    }, 600);
}

const plusBtn = document.getElementById('plusBtn');
const faqMenu = document.getElementById('faqMenu');
const faqGrid = document.getElementById('faqGrid');

/**
 * Initialize FAQ Grid
 */
function initFAQMenu() {
    Object.keys(FAQ_DATA).forEach(category => {
        const item = document.createElement('div');
        item.className = 'faq-item';
        item.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        item.onclick = (e) => {
            e.stopPropagation();
            const query = category.charAt(0).toUpperCase() + category.slice(1);
            addMessage(query, 'user');
            handleBotResponse(query);
            faqMenu.style.display = 'none';
        };
        faqGrid.appendChild(item);
    });
}

initFAQMenu();

plusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isVisible = faqMenu.style.display === 'flex';
    faqMenu.style.display = isVisible ? 'none' : 'flex';
});

document.addEventListener('click', () => {
    faqMenu.style.display = 'none';
});

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = userInput.value.trim();
    if (!query) return;

    addMessage(query, 'user');
    userInput.value = '';
    handleBotResponse(query);
    faqMenu.style.display = 'none';
});

window.handleSuggestion = (text) => {
    userInput.value = text;
    chatForm.dispatchEvent(new Event('submit'));
};

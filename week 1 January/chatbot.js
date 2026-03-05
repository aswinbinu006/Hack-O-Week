/**
 * EduBot — Rule-Based FAQ Chatbot
 * Pattern matching + keyword scoring. Zero ML.
 */

// ─── FAQ Database ──────────────────────────────────────────
const FAQS = [
    {
        id: "timings",
        kw: ["timing", "timings", "time", "hours", "open", "close", "working", "schedule", "when"],
        rx: [/when.*open/i, /what.*time/i, /institute.*tim/i, /working.*hour/i, /office.*hour/i],
        label: "Institute Timings",
        a: `<strong>Institute Timings</strong><br><br>
<strong>Mon – Fri:</strong> 8:00 AM – 5:00 PM<br>
<strong>Saturday:</strong> 9:00 AM – 1:00 PM<br>
<strong>Sunday &amp; Holidays:</strong> Closed<br><br>
<strong>Admin Office:</strong> 9:00 AM – 4:30 PM (Mon–Fri)<br>
<strong>Admission Counter:</strong> 10:00 AM – 3:00 PM (Mon–Sat)<br><br>
During exam periods the campus may stay open until 7:00 PM.`
    },
    {
        id: "admission",
        kw: ["admission", "admissions", "admit", "enroll", "enrollment", "register", "registration", "join", "apply", "application"],
        rx: [/how.*admi/i, /admission.*process/i, /how.*apply/i, /how.*enroll/i, /how.*join/i],
        label: "Admission Process",
        a: `<strong>Admission Process</strong><br><br>
1. Visit the website or admission counter<br>
2. Fill out the application form (online / offline)<br>
3. Submit required documents<br>
4. Pay the application fee — ₹500<br>
5. Entrance test / interview (if applicable)<br>
6. Check the merit list on the notice board<br>
7. Complete fee payment &amp; confirm admission<br><br>
<strong>Window:</strong> June 1 – July 31<br>
Late admissions considered subject to seat availability.`
    },
    {
        id: "fees",
        kw: ["fee", "fees", "cost", "tuition", "payment", "price", "charges", "how much"],
        rx: [/fee.*struc/i, /how.*much/i, /tuition/i, /what.*cost/i],
        label: "Fee Structure",
        a: `<strong>Fee Structure (per year)</strong><br><br>
<strong>Undergraduate</strong><br>
B.Tech / B.E. — ₹1,20,000<br>
B.Sc. — ₹45,000 · BBA / BCA — ₹60,000<br><br>
<strong>Postgraduate</strong><br>
M.Tech — ₹1,50,000 · MBA — ₹1,80,000<br>
M.Sc. — ₹55,000<br><br>
<strong>Other charges:</strong> Library ₹2k, Lab ₹5k, Exam ₹3k/sem<br><br>
Payment via UPI, net-banking, card, DD, or cash. Instalment facility available — contact the accounts office.`
    },
    {
        id: "contact",
        kw: ["contact", "phone", "email", "call", "reach", "address", "location", "telephone", "number", "where"],
        rx: [/how.*contact/i, /phone.*number/i, /email/i, /where.*locat/i, /contact.*info/i],
        label: "Contact Info",
        a: `<strong>Contact Information</strong><br><br>
<strong>Address:</strong> Symbiosis Institute of Technology, Nagpur Campus, Maharashtra<br><br>
<strong>Phone:</strong> +91 712 XXX XXXX<br>
<strong>Email:</strong> info@sitnagpur.siu.edu.in<br>
<strong>Web:</strong> www.sitnagpur.siu.edu.in<br><br>
<strong>Admission Helpline:</strong> +91 20 2529 3800 (Symbiosis Central)<br>
<strong>Placement Cell:</strong> placements@sitnagpur.siu.edu.in`
    },
    {
        id: "courses",
        kw: ["course", "courses", "program", "programs", "department", "departments", "branch", "stream", "offered", "available", "subject", "specialization", "specializations", "aiml", "data science", "cyber", "cse", "btech"],
        rx: [/what.*course/i, /course.*offer/i, /what.*program/i, /which.*branch/i, /which.*department/i, /special/i, /btech/i, /b\.?tech/i],
        label: "Courses Offered",
        a: `<strong>Course Offered — B.Tech CSE</strong><br><br>
SIT Nagpur offers a single undergraduate program:<br>
<strong>B.Tech in Computer Science &amp; Engineering (4 years)</strong><br><br>
<strong>Specializations (chosen from 3rd Semester):</strong><br>
• Artificial Intelligence &amp; Machine Learning (AI/ML)<br>
• Data Science<br>
• Cyber Security<br><br>
Students follow a common CSE curriculum in Semesters 1 &amp; 2, then select their specialization track from Semester 3 onwards based on interest and availability.`
    },
    {
        id: "library",
        kw: ["library", "books", "reading", "borrow", "issue", "journals", "e-library"],
        rx: [/library.*tim/i, /when.*library/i, /library.*open/i, /library.*hour/i],
        label: "Library",
        a: `<strong>Library Info</strong><br><br>
<strong>Hours:</strong> Mon–Fri 8 AM – 8 PM · Sat 9 AM – 5 PM · Sun 10 AM – 2 PM<br>
Exam season: 7 AM – 10 PM<br><br>
50,000+ books &amp; journals · JSTOR, IEEE Xplore, Springer access · dedicated e-library section<br><br>
<strong>Borrow limits:</strong> UG 3 books / 14 days · PG 5 / 21 days · Faculty 10 / 30 days<br>
Late fine: ₹2 per day per book.`
    },
    {
        id: "hostel",
        kw: ["hostel", "accommodation", "room", "boarding", "stay", "residential", "mess"],
        rx: [/hostel/i, /accommodat/i, /where.*stay/i],
        label: "Hostel",
        a: `<strong>Hostel Facility</strong><br><br>
Boys' Hostel — 3 blocks (600 seats) · Girls' Hostel — 2 blocks (400 seats)<br><br>
<strong>Fees per year:</strong><br>
Single ₹72,000 · Double ₹48,000 · Triple ₹36,000<br>
Mess — ₹42,000 (breakfast, lunch, dinner)<br><br>
<strong>Amenities:</strong> Wi-Fi, hot water, laundry, gym, common room, 24/7 security, CCTV, first-aid.<br>
Allotment is first-come-first-served — apply early.`
    },
    {
        id: "exams",
        kw: ["exam", "exams", "examination", "test", "midterm", "semester", "result", "marks", "grade", "grading"],
        rx: [/exam.*schedul/i, /when.*exam/i, /exam.*date/i, /result/i, /grad/i],
        label: "Exams",
        a: `<strong>Examination Schedule</strong><br><br>
<strong>Mid-Sem:</strong> Oct (odd) / Mar (even)<br>
<strong>End-Sem:</strong> Dec (odd) / May (even)<br>
<strong>Supplementary:</strong> July<br><br>
<strong>Evaluation:</strong> Internal 40 (Assign 10 + Mid 20 + Attend 5 + Quiz 5) · External 60<br><br>
<strong>Grading:</strong> O 90–100 · A+ 80–89 · A 70–79 · B+ 60–69 · B 50–59 · C 40–49 · F &lt;40<br>
Results on the student portal within 3 weeks.`
    },
    {
        id: "placements",
        kw: ["placement", "placements", "job", "recruit", "recruitment", "company", "companies", "career", "salary", "package", "hire", "campus"],
        rx: [/placement/i, /campus.*recruit/i, /which.*compan/i, /average.*salary/i],
        label: "Placements",
        a: `<strong>Placement Highlights</strong><br><br>
<strong>Last year:</strong> 92% placed · Highest ₹24 LPA · Average ₹6.5 LPA · 450+ offers<br><br>
<strong>Top recruiters:</strong> TCS, Infosys, Wipro, Cognizant, Amazon, Microsoft, Deloitte, Accenture, KPMG, L&amp;T, Bosch &amp; 100+ more<br><br>
<strong>Process:</strong> PPT → Aptitude → GD → Tech Interview → HR Interview<br><br>
Training in aptitude, soft skills, mock interviews &amp; resume building from 3rd year.<br>
Contact: placements@sitnagpur.siu.edu.in`
    },
    {
        id: "scholarships",
        kw: ["scholarship", "scholarships", "financial aid", "fee waiver", "concession", "merit", "stipend"],
        rx: [/scholarship/i, /financial.*aid/i, /fee.*waiv/i, /merit.*scholar/i],
        label: "Scholarships",
        a: `<strong>Scholarships &amp; Financial Aid</strong><br><br>
<strong>Merit-based:</strong><br>
90%+ → 100% tuition waiver · 80%+ → 50% · 75%+ → 25%<br><br>
<strong>Need-based:</strong><br>
Income &lt;₹2.5 LPA → up to 75% concession · &lt;₹5 LPA → up to 40%<br><br>
<strong>Government:</strong> SC/ST/OBC, minority, NSP eligible<br>
<strong>Special:</strong> Sports excellence, PG research fellowship<br><br>
Apply within the first month of admission.`
    },
    {
        id: "facilities",
        kw: ["facility", "facilities", "campus", "infrastructure", "lab", "laboratory", "wifi", "canteen", "cafeteria", "auditorium"],
        rx: [/facilit/i, /campus/i, /infrastruc/i, /what.*lab/i],
        label: "Campus Facilities",
        a: `<strong>Campus Facilities</strong><br><br>
<strong>Academic:</strong> 30+ labs · smart classrooms · 500+ computers · 100 Mbps Wi‑Fi<br><br>
<strong>Welfare:</strong> Medical centre with ambulance · counselling centre · multi-cuisine cafeteria<br><br>
<strong>Recreation:</strong> 1000-seat auditorium · amphitheatre · student activity centre<br><br>
<strong>Others:</strong> ATM, stationery, photocopy · solar buildings · 24/7 CCTV security<br>
Campus tours every Saturday at 10 AM — register on the website.`
    },
    {
        id: "attendance",
        kw: ["attendance", "absent", "leave", "minimum attendance", "shortage", "percentage"],
        rx: [/attendance/i, /leave.*polic/i],
        label: "Attendance Policy",
        a: `<strong>Attendance Policy</strong><br><br>
<strong>Minimum:</strong> 75% per subject<br><br>
Below 75% → cannot sit for end-sem<br>
Below 65% → warning to student &amp; parents<br>
Below 50% → risk of year-back<br><br>
<strong>Leave:</strong> Medical (15 days / sem with doctor note) · Event (HOD approval) · Personal (5 days / sem with parent consent)<br><br>
Attendance is tracked via biometric / smart card — weekly SMS to parents. Check anytime on the student portal.`
    },
    {
        id: "sports",
        kw: ["sport", "sports", "games", "playground", "gym", "cricket", "football", "basketball", "athletics", "tournament"],
        rx: [/sport/i, /playground/i, /gym/i],
        label: "Sports",
        a: `<strong>Sports Facilities</strong><br><br>
<strong>Outdoor:</strong> Cricket ground · football &amp; hockey field · basketball &amp; volleyball courts · 400 m track · 2 tennis courts<br><br>
<strong>Indoor:</strong> Gym · 4 badminton courts · table tennis · chess &amp; carrom · yoga hall<br><br>
University champions in cricket &amp; basketball · state medals in athletics<br>
Annual fest "SPORTIVA" every February<br>
Timings: 5:30–7:30 AM &amp; 4–6 PM · professional coaches available.`
    },
    {
        id: "transport",
        kw: ["transport", "bus", "shuttle", "pick up", "drop", "vehicle", "conveyance", "route"],
        rx: [/transport/i, /bus.*route/i, /bus.*service/i, /bus.*fee/i, /bus.*timing/i],
        label: "Transport",
        a: `<strong>Transport Facility</strong><br><br>
25+ buses covering major city routes.<br><br>
<strong>Pick-up:</strong> 7:00 – 8:30 AM · <strong>Drop:</strong> 4:30 – 6:00 PM · Late (exams): 7 PM<br><br>
<strong>Annual fees:</strong> &lt;10 km ₹15,000 · 10–25 km ₹22,000 · 25 km+ ₹30,000<br><br>
GPS tracking on the student app.<br>
Contact: 080-1234-9999`
    },
    {
        id: "documents",
        kw: ["document", "documents", "certificates", "papers", "submit", "proof", "id proof"],
        rx: [/document.*requir/i, /what.*document/i, /which.*document/i, /document.*need/i],
        label: "Documents Required",
        a: `<strong>Documents for Admission</strong><br><br>
<strong>Mandatory:</strong><br>
• 10th &amp; 12th mark sheets (original + 2 copies)<br>
• Transfer &amp; migration certificates<br>
• Character certificate · entrance score card<br>
• 6 passport photos · Aadhaar card<br>
• Caste certificate (if applicable)<br><br>
<strong>Additional:</strong> Income cert (scholarship) · sports / NCC / NSS certs · gap cert · medical fitness cert<br><br>
All documents must be self-attested. Originals verified &amp; returned.`
    }
];

// ─── Greetings / Farewells ────────────────────────────────
const HELLO = {
    kw: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greetings"],
    rx: [/^hi\b/i, /^hey\b/i, /^hello\b/i, /^good\s*(morning|afternoon|evening)/i],
    res: [
        "Hey! 👋 Ask me anything about SIT Nagpur — admissions, fees, timings, placements, you name it.",
        "Hi there! What would you like to know about Symbiosis Institute of Technology, Nagpur?",
        "Hello! I'm here to help with SIT Nagpur-related questions. Fire away!",
    ]
};
const BYE = {
    kw: ["bye", "goodbye", "see you", "thanks", "thank you", "take care", "quit", "exit"],
    rx: [/^bye\b/i, /^goodbye/i, /thank/i, /^quit/i, /^exit/i],
    res: [
        "Bye! Feel free to come back anytime. 👋",
        "Thanks for chatting! All the best. 😊",
        "Take care — reach out whenever you need help!",
    ]
};

const FALLBACK = [
    `Sorry, I don't have info on that yet. I can help with admissions, fees, B.Tech CSE specializations, timings, placements, hostel, library, exams, sports, transport, attendance, scholarships, facilities, and required documents.<br><br>For anything else, contact the SIT Nagpur office at <strong>+91 712 XXX XXXX</strong> or <strong>info@sitnagpur.siu.edu.in</strong>.`,
    `Hmm, that's outside my FAQ list. Try asking about admissions, courses, fees, hostel, placements, or use the sidebar to pick a topic.<br><br>Need personalised help? Contact <strong>info@sitnagpur.siu.edu.in</strong>.`
];

// ─── Engine ───────────────────────────────────────────────
class EduBot {
    constructor() {
        this.convo = document.getElementById('convo');
        this.input = document.getElementById('input');
        this.form = document.getElementById('composer');
        this.welcome = document.getElementById('welcome');
        this.panel = document.getElementById('panel');
        this.overlay = document.getElementById('overlay');
        this.bind();
    }

    bind() {
        // Send
        this.form.addEventListener('submit', e => { e.preventDefault(); this.send(); });

        // Auto-resize
        this.input.addEventListener('input', () => {
            this.input.style.height = 'auto';
            this.input.style.height = Math.min(this.input.scrollHeight, 110) + 'px';
        });

        // Clear
        document.getElementById('clearBtn').addEventListener('click', () => this.reset());

        // FAQ items
        document.querySelectorAll('[data-q]').forEach(el =>
            el.addEventListener('click', () => { this.input.value = el.dataset.q; this.send(); })
        );

        // Mobile panel
        document.getElementById('hamburger').addEventListener('click', () => this.openPanel());
        document.getElementById('panelClose').addEventListener('click', () => this.closePanel());
        this.overlay.addEventListener('click', () => this.closePanel());
    }

    openPanel() { this.panel.classList.add('open'); this.overlay.classList.add('show'); }
    closePanel() { this.panel.classList.remove('open'); this.overlay.classList.remove('show'); }

    // ─── Sending ──────────────────────────────────────────
    send() {
        const text = this.input.value.trim();
        if (!text) return;
        if (this.welcome) { this.welcome.remove(); this.welcome = null; }
        this.addMsg(text, 'user');
        this.input.value = ''; this.input.style.height = 'auto';
        this.closePanel();

        // Show typing, then respond
        const typing = this.showTyping();
        const delay = 350 + Math.random() * 450;
        setTimeout(() => {
            typing.remove();
            const r = this.match(text);
            this.addMsg(r.html, 'bot', r.label);
        }, delay);
    }

    // ─── Pattern Matcher ──────────────────────────────────
    match(raw) {
        const norm = raw.toLowerCase().replace(/[^\w\s]/g, '').trim();
        const words = norm.split(/\s+/);

        if (this._hits(norm, words, HELLO)) return { html: this._pick(HELLO.res), label: null };
        if (this._hits(norm, words, BYE)) return { html: this._pick(BYE.res), label: null };

        let best = null, top = 0;
        for (const f of FAQS) {
            let s = 0;
            for (const k of f.kw) {
                if (k.includes(' ')) { if (norm.includes(k)) s += 3; }
                else if (words.includes(k)) s += 2;
                else if (norm.includes(k)) s += 1;
            }
            for (const r of f.rx) { if (r.test(raw)) { s += 4; break; } }
            if (s > top) { top = s; best = f; }
        }

        if (best && top >= 2) return { html: best.a, label: best.label };
        return { html: this._pick(FALLBACK), label: null };
    }

    _hits(norm, words, cat) {
        for (const k of cat.kw) {
            if (k.includes(' ') ? norm.includes(k) : words.includes(k)) return true;
        }
        for (const r of cat.rx) { if (r.test(norm)) return true; }
        return false;
    }

    _pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    // ─── DOM helpers ──────────────────────────────────────
    addMsg(html, who, label) {
        const el = document.createElement('div');
        el.className = `msg is-${who}`;

        const head = document.createElement('div');
        head.className = 'msg-head';
        const name = document.createElement('span');
        name.className = 'msg-name';
        name.textContent = who === 'bot' ? 'EduBot' : 'You';
        const time = document.createElement('span');
        time.className = 'msg-time';
        time.textContent = this._time();
        head.append(name, time);

        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.innerHTML = html;

        el.append(head, bubble);
        this.convo.appendChild(el);
        this._scroll();
    }

    showTyping() {
        const el = document.createElement('div');
        el.className = 'msg is-bot';
        const head = document.createElement('div');
        head.className = 'msg-head';
        const name = document.createElement('span');
        name.className = 'msg-name';
        name.textContent = 'EduBot';
        head.append(name);
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.innerHTML = '<span class="dots"><span></span><span></span><span></span></span>';
        el.append(head, bubble);
        this.convo.appendChild(el);
        this._scroll();
        return el;
    }

    reset() {
        this.convo.innerHTML = '';
        const w = document.createElement('div');
        w.className = 'welcome'; w.id = 'welcome';
        w.innerHTML = `
            <div class="welcome-badge">FAQ Assistant</div>
            <h1 class="welcome-h">Hi there 👋</h1>
            <p class="welcome-p">I can answer questions about <strong>SIT Nagpur</strong> — admissions, B.Tech CSE, specializations, fees, timings, placements, and more.</p>
            <div class="starters">
                <button class="starter" data-q="What are the institute timings?">Institute timings</button>
                <button class="starter" data-q="How does admission work?">How admissions work</button>
                <button class="starter" data-q="What courses are available?">Courses available</button>
                <button class="starter" data-q="Tell me about placements">Placement stats</button>
                <button class="starter" data-q="What is the fee structure?">Fee structure</button>
                <button class="starter" data-q="Is hostel facility available?">Hostel info</button>
            </div>`;
        this.convo.appendChild(w);
        this.welcome = w;
        w.querySelectorAll('[data-q]').forEach(el =>
            el.addEventListener('click', () => { this.input.value = el.dataset.q; this.send(); })
        );
    }

    _scroll() { requestAnimationFrame(() => { this.convo.scrollTop = this.convo.scrollHeight; }); }
    _time() { return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }); }
}

// ─── Init ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    new EduBot();
    document.getElementById('input').focus();
});

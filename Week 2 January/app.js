/**
 * app.js — Dashboard UI controller
 */
(function () {
    'use strict';

    const preprocessor = new TextPreprocessor();

    // DOM
    const queryInput = document.getElementById('query-input');
    const btnProcess = document.getElementById('btn-process');
    const btnExample = document.getElementById('btn-example');
    const resultCard = document.getElementById('result-card');
    const resultOriginal = document.getElementById('result-original');
    const resultProcessed = document.getElementById('result-processed');
    const resultStats = document.getElementById('result-stats');
    const pipelineStatus = document.getElementById('pipeline-status');

    // Sidebar stats
    const ssWords = document.getElementById('ss-words');
    const ssOut = document.getElementById('ss-out');
    const ssRemoved = document.getElementById('ss-removed');
    const ssFixed = document.getElementById('ss-fixed');

    // Sidebar nav badges
    const badges = [
        document.getElementById('badge-1'),
        document.getElementById('badge-2'),
        document.getElementById('badge-3'),
        document.getElementById('badge-4'),
        document.getElementById('badge-5'),
        document.getElementById('badge-6'),
    ];

    // Sidebar nav items
    const navItems = [
        document.getElementById('nav-1'),
        document.getElementById('nav-2'),
        document.getElementById('nav-3'),
        document.getElementById('nav-4'),
        document.getElementById('nav-5'),
        document.getElementById('nav-6'),
    ];

    const stepEls = {
        lowercase: document.getElementById('step-lowercase'),
        tokenize: document.getElementById('step-tokenize'),
        punctuation: document.getElementById('step-punctuation'),
        stopwords: document.getElementById('step-stopwords'),
        spelling: document.getElementById('step-spelling'),
        final: document.getElementById('step-final'),
    };

    const outputEls = {
        lowercase: document.getElementById('output-lowercase'),
        tokenize: document.getElementById('output-tokenize'),
        punctuation: document.getElementById('output-punctuation'),
        stopwords: document.getElementById('output-stopwords'),
        spelling: document.getElementById('output-spelling'),
        final: document.getElementById('output-final'),
    };

    const stepKeys = ['lowercase', 'tokenize', 'punctuation', 'stopwords', 'spelling', 'final'];

    const examples = [
        'Can u plz tell me the Exam schedule for NEXT semester??',
        'How do I registr for the new subj in sem 3??!',
        'Where is the lib, and what r the timings for tdy?',
        'I need info abt the scholrship application deadline plss!',
        'Whn is the nxt hw submission deadline for the AI class?',
        'Can u hlp me find my attendence record for this sem?',
        'What is the addmission process for MBA in our uni??',
        'Plz give me the calender for upcoming exams asap!!',
        'I wanna know abt the hostel accomodation charges thx',
        'How do I get a certificat for my internship from the dept?',
    ];
    let exIdx = 0;

    btnProcess.addEventListener('click', runPipeline);
    btnExample.addEventListener('click', loadExample);
    queryInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); runPipeline(); }
    });

    function loadExample() {
        queryInput.value = examples[exIdx % examples.length];
        exIdx++;
        queryInput.focus();
    }

    function reset() {
        Object.values(stepEls).forEach(el => el.classList.remove('active', 'complete'));
        Object.values(outputEls).forEach(el => el.innerHTML = '');
        resultCard.classList.remove('visible');
        resultOriginal.textContent = '—';
        resultProcessed.textContent = '—';
        resultStats.innerHTML = '';

        stepKeys.forEach((key, i) => {
            const chip = stepEls[key].querySelector('.step-chip');
            if (chip) chip.textContent = 'Idle';
            badges[i].textContent = '—';
            navItems[i].classList.remove('active', 'done');
        });

        ssWords.textContent = '0';
        ssOut.textContent = '0';
        ssRemoved.textContent = '0';
        ssFixed.textContent = '0';

        pipelineStatus.innerHTML = '<span class="status-light"></span>Ready';
    }

    function token(text, cls, i) {
        const s = document.createElement('span');
        s.className = ('token ' + cls).trim();
        s.textContent = text;
        s.style.animationDelay = (i * 25) + 'ms';
        return s;
    }

    function box() {
        const d = document.createElement('div');
        d.className = 'output-box';
        return d;
    }

    function arrow() {
        const a = document.createElement('span');
        a.className = 'change-arrow';
        a.textContent = '→';
        return a;
    }

    function resultBar(text) {
        const wrap = document.createElement('div');
        wrap.className = 'step-result';
        wrap.innerHTML = `
            <span class="step-result-label">Result</span>
            <span class="step-result-text">${text}</span>
            <button class="copy-btn" type="button">Copy</button>
        `;
        const btn = wrap.querySelector('.copy-btn');
        btn.addEventListener('click', () => {
            navigator.clipboard.writeText(text).then(() => {
                btn.textContent = 'Copied!';
                btn.classList.add('copied');
                setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 1500);
            });
        });
        return wrap;
    }

    function animateStep(key, idx, renderFn) {
        return new Promise(resolve => {
            const el = stepEls[key];
            const chip = el.querySelector('.step-chip');
            el.classList.add('active');
            chip.textContent = 'Running';
            navItems[idx].classList.add('active');
            badges[idx].textContent = '⟳';

            setTimeout(() => {
                renderFn();
                el.classList.remove('active');
                el.classList.add('complete');
                chip.textContent = 'Done';
                navItems[idx].classList.remove('active');
                navItems[idx].classList.add('done');
                badges[idx].textContent = '✓';
                resolve();
            }, 320);
        });
    }

    function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

    async function runPipeline() {
        const raw = queryInput.value.trim();
        if (!raw) { queryInput.focus(); return; }

        reset();
        btnProcess.disabled = true;
        btnProcess.style.opacity = '0.6';
        pipelineStatus.innerHTML = '<span class="status-light" style="background:var(--orange);box-shadow:0 0 6px rgba(249,115,22,.4)"></span>Processing...';

        const r = preprocessor.process(raw);
        if (!r) { btnProcess.disabled = false; btnProcess.style.opacity = ''; return; }

        // Update sidebar stats
        ssWords.textContent = r.stats.originalWordCount;

        // 1 – Lowercase: show word-level changes
        await animateStep('lowercase', 0, () => {
            const b = box();
            const origWords = raw.split(/\s+/);
            const lowerWords = r.steps.lowercase.split(/\s+/);
            origWords.forEach((w, i) => {
                const lw = lowerWords[i] || w.toLowerCase();
                if (w !== lw) {
                    b.appendChild(token(w, 'removed', i));
                    b.appendChild(arrow());
                    b.appendChild(token(lw, 'corrected', i));
                } else {
                    b.appendChild(token(w, '', i));
                }
            });
            outputEls.lowercase.appendChild(b);
        });

        await wait(60);

        // 2 – Tokenize
        await animateStep('tokenize', 1, () => {
            const b = box();
            r.steps.tokenize.forEach((t, i) => b.appendChild(token(t, '', i)));
            outputEls.tokenize.appendChild(b);
        });

        await wait(60);

        // 3 – Punctuation
        await animateStep('punctuation', 2, () => {
            const b = box();
            r.steps.punctuation.before.forEach((t, i) => {
                const clean = t.replace(/[^\w\s]|_/g, '');
                if (clean !== t) {
                    b.appendChild(token(t, 'removed', i));
                    if (clean.length > 0) {
                        b.appendChild(arrow());
                        b.appendChild(token(clean, 'changed', i));
                    }
                } else {
                    b.appendChild(token(t, '', i));
                }
            });
            outputEls.punctuation.appendChild(b);
        });

        await wait(60);

        // 4 – Stopwords
        await animateStep('stopwords', 3, () => {
            const b = box();
            const stops = preprocessor.stopwords;
            r.steps.stopwords.before.forEach((t, i) => {
                b.appendChild(token(t, stops.has(t) ? 'removed' : '', i));
            });
            outputEls.stopwords.appendChild(b);

            ssRemoved.textContent = r.stats.stopwordsRemoved;
        });

        await wait(60);

        // 5 – Spelling
        await animateStep('spelling', 4, () => {
            const b = box();
            const changeMap = {};
            r.steps.spelling.changes.forEach(c => { changeMap[c.from] = c.to; });
            r.steps.spelling.before.forEach((t, i) => {
                if (changeMap[t]) {
                    b.appendChild(token(t, 'removed', i));
                    b.appendChild(arrow());
                    b.appendChild(token(changeMap[t], 'corrected', i));
                } else {
                    b.appendChild(token(t, '', i));
                }
            });
            if (r.steps.spelling.changes.length === 0) {
                const note = document.createElement('span');
                note.style.cssText = 'color:var(--text3);font-size:.74rem;font-style:italic;';
                note.textContent = '(no corrections needed)';
                b.appendChild(note);
            }
            outputEls.spelling.appendChild(b);

            ssFixed.textContent = r.stats.spellingCorrections;
        });

        await wait(60);

        // 6 – Final Result
        await animateStep('final', 5, () => {
            // Show before → after comparison
            const b = box();
            const origLabel = document.createElement('span');
            origLabel.className = 'output-label';
            origLabel.textContent = 'Original';
            const origBox = box();
            origBox.style.marginBottom = '8px';
            const origSpan = document.createElement('span');
            origSpan.style.cssText = 'font-family:var(--mono);font-size:.76rem;color:var(--text2);opacity:.7;text-decoration:line-through;';
            origSpan.textContent = r.original;
            origBox.appendChild(origSpan);

            const finalLabel = document.createElement('span');
            finalLabel.className = 'output-label';
            finalLabel.style.marginTop = '8px';
            finalLabel.textContent = 'Cleaned Output';

            outputEls.final.appendChild(origLabel);
            outputEls.final.appendChild(origBox);
            outputEls.final.appendChild(finalLabel);
            outputEls.final.appendChild(resultBar(r.final));
        });

        // Result
        await wait(200);
        ssOut.textContent = r.stats.finalWordCount;

        resultOriginal.textContent = '"' + r.original + '"';
        resultProcessed.textContent = '"' + r.final + '"';
        resultStats.innerHTML = `
            <div class="metric"><span class="metric-num">${r.stats.originalWordCount}</span><span class="metric-lbl">Words In</span></div>
            <div class="metric"><span class="metric-num">${r.stats.finalWordCount}</span><span class="metric-lbl">Words Out</span></div>
            <div class="metric"><span class="metric-num">${r.stats.stopwordsRemoved}</span><span class="metric-lbl">Removed</span></div>
            <div class="metric"><span class="metric-num">${r.stats.spellingCorrections}</span><span class="metric-lbl">Fixed</span></div>
            <div class="metric"><span class="metric-num">${r.stats.reductionPercent}%</span><span class="metric-lbl">Reduced</span></div>
        `;
        resultCard.classList.add('visible');

        pipelineStatus.innerHTML = '<span class="status-light"></span>Complete';

        // Scroll result into view
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        btnProcess.disabled = false;
        btnProcess.style.opacity = '';
    }

    loadExample();
})();

/**
 * preprocessor.js
 * ─────────────────────────────────────────────────────────────────
 * Core NLP Text Preprocessing module for student queries.
 *
 * Exports a TextPreprocessor class that performs:
 *   1. Lowercasing
 *   2. Tokenization
 *   3. Punctuation removal
 *   4. Stopword removal
 *   5. Basic spelling / abbreviation normalization
 *
 * Each step returns its intermediate result so the UI can visualize
 * the transformation pipeline step-by-step.
 * ─────────────────────────────────────────────────────────────────
 */

class TextPreprocessor {

    constructor() {
        /**
         * Common English stopwords — words that typically don't carry
         * meaning useful for query matching.
         */
        this.stopwords = new Set([
            'my', 'myself', 'ours', 'ourselves',
            'your', 'yours', 'yourself', 'yourselves',
            'him', 'his', 'himself', 'her', 'hers', 'herself',
            'its', 'itself', 'them', 'their', 'theirs', 'themselves',
            'which', 'whom',
            'this', 'that', 'these', 'those',
            'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
            'have', 'has', 'had', 'having',
            'do', 'does', 'did', 'doing',
            'a', 'an', 'the',
            'and', 'as', 'until', 'while',
            'against', 'between',
            'through', 'during', 'above', 'below',
            'up', 'down', 'out', 'off',
            'over', 'under', 'again', 'further', 'then', 'once',
            'all', 'both', 'each', 'few', 'more', 'most', 'other',
            'some', 'such', 'nor', 'only', 'own', 'same',
            'so', 'than', 'too', 'very',
            's', 't', 'just', 'don', 'now',
            'd', 'll', 'm', 'o', 're', 've', 'y',
            'ain', 'aren', 'couldn', 'didn', 'doesn', 'hadn', 'hasn',
            'haven', 'isn', 'ma', 'mightn', 'mustn', 'needn', 'shan',
            'shouldn', 'wasn', 'weren', 'won', 'wouldn'
        ]);

        /**
         * Abbreviation & common misspelling dictionary.
         * Maps informal/shortened words to their intended forms.
         */
        this.spellingMap = {
            // Common abbreviations
            'plz': 'please',
            'pls': 'please',
            'plss': 'please',
            'info': 'information',
            'u': 'you',
            'ur': 'your',
            'r': 'are',
            'k': 'okay',
            'ok': 'okay',
            'thx': 'thanks',
            'thnx': 'thanks',
            'thanx': 'thanks',
            'ty': 'thank you',
            'bc': 'because',
            'bcz': 'because',
            'bcoz': 'because',
            'cuz': 'because',
            'coz': 'because',
            'abt': 'about',
            'dept': 'department',
            'sem': 'semester',
            'prof': 'professor',
            'b4': 'before',
            'w/': 'with',
            'w/o': 'without',
            'asap': 'as soon as possible',
            'tho': 'though',
            'gonna': 'going to',
            'wanna': 'want to',
            'gotta': 'got to',
            'kinda': 'kind of',
            'dunno': 'do not know',
            'idk': 'i do not know',
            'lol': 'laugh',
            'nvm': 'never mind',
            'omg': 'oh my god',
            'msg': 'message',
            'hw': 'homework',
            'hmwk': 'homework',
            'assgnmnt': 'assignment',
            'assgn': 'assignment',
            'tmrw': 'tomorrow',
            'tmr': 'tomorrow',
            'yday': 'yesterday',
            'ystrdy': 'yesterday',
            'tdy': 'today',
            'nxt': 'next',
            'prev': 'previous',
            'govt': 'government',
            'govt.': 'government',
            'approx': 'approximately',
            'req': 'requirement',
            'reqd': 'required',
            'ans': 'answer',
            'ques': 'question',
            'qn': 'question',
            'qns': 'questions',
            'exam': 'exam',
            'exams': 'exams',
            'lib': 'library',
            'uni': 'university',
            'univ': 'university',
            'sched': 'schedule',
            'syllabus': 'syllabus', // already correct
            'subj': 'subject',
            'lab': 'laboratory',
            'lec': 'lecture',
            'rec': 'recitation',
            'sec': 'section',
            'TA': 'teaching assistant',
            'ta': 'teaching assistant',

            // Common misspellings
            'teh': 'the',
            'helo': 'hello',
            'hlp': 'help',
            'studing': 'studying',
            'registr': 'register',
            'scholrship': 'scholarship',
            'scholership': 'scholarship',
            'scholarsip': 'scholarship',
            'attendence': 'attendance',
            'attendace': 'attendance',
            'regestration': 'registration',
            'registeration': 'registration',
            'accomodation': 'accommodation',
            'acommodation': 'accommodation',
            'calender': 'calendar',
            'calander': 'calendar',
            'schdule': 'schedule',
            'schedual': 'schedule',
            'addmission': 'admission',
            'admision': 'admission',
            'certificat': 'certificate',
            'certficate': 'certificate',
            'bussiness': 'business',
            'definately': 'definitely',
            'recieve': 'receive',
            'acheive': 'achieve',
            'occured': 'occurred',
            'refrence': 'reference',
            'refrences': 'references',
            'managment': 'management',
            'enviroment': 'environment',
            'goverment': 'government',
            'libary': 'library',
            'libarary': 'library',
        };
    }

    /* ──────────────────────────────────────────────
       Step 1 — Lowercasing
       ────────────────────────────────────────────── */
    lowercase(text) {
        return text.toLowerCase();
    }

    /* ──────────────────────────────────────────────
       Step 2 — Tokenization
       Split on whitespace boundaries to produce
       individual word tokens.
       ────────────────────────────────────────────── */
    tokenize(text) {
        return text
            .split(/\s+/)
            .filter(token => token.length > 0);
    }

    /* ──────────────────────────────────────────────
       Step 3 — Punctuation Removal
       Strip punctuation characters from each token.
       Tokens that become empty after stripping are
       removed entirely.
       ────────────────────────────────────────────── */
    removePunctuation(tokens) {
        return tokens
            .map(token => token.replace(/[^\w\s]|_/g, ''))
            .filter(token => token.length > 0);
    }

    /* ──────────────────────────────────────────────
       Step 4 — Stopword Removal
       Filter out tokens that appear in the stopword
       list. Returns an object with kept & removed
       tokens for visualization.
       ────────────────────────────────────────────── */
    removeStopwords(tokens) {
        const kept = [];
        const removed = [];
        for (const token of tokens) {
            if (this.stopwords.has(token)) {
                removed.push(token);
            } else {
                kept.push(token);
            }
        }
        return { kept, removed };
    }

    /* ──────────────────────────────────────────────
       Step 5 — Spelling / Abbreviation Normalization
       Look up each token in the spelling map and
       replace it if a correction exists. Returns
       an object with corrected tokens and a log
       of changes made.
       ────────────────────────────────────────────── */
    normalizeSpelling(tokens) {
        const corrected = [];
        const changes = [];

        for (const token of tokens) {
            if (this.spellingMap[token] && this.spellingMap[token] !== token) {
                corrected.push(this.spellingMap[token]);
                changes.push({ from: token, to: this.spellingMap[token] });
            } else {
                corrected.push(token);
            }
        }

        return { corrected, changes };
    }

    /* ──────────────────────────────────────────────
       Full Pipeline
       Run all preprocessing steps in order and return
       all intermediate results.
       ────────────────────────────────────────────── */
    process(rawText) {
        const original = rawText.trim();
        if (!original) return null;

        // Step 1
        const lowercased = this.lowercase(original);

        // Step 2
        const tokens = this.tokenize(lowercased);

        // Step 3
        const noPunctuation = this.removePunctuation(tokens);

        // Step 4
        const stopwordResult = this.removeStopwords(noPunctuation);

        // Step 5
        const spellingResult = this.normalizeSpelling(stopwordResult.kept);

        // Reconstruct final text
        const finalText = spellingResult.corrected.join(' ');

        return {
            original,
            steps: {
                lowercase: lowercased,
                tokenize: tokens,
                punctuation: {
                    before: tokens,
                    after: noPunctuation,
                    removed: tokens.filter(t => t !== t.replace(/[^\w\s]|_/g, ''))
                },
                stopwords: {
                    before: noPunctuation,
                    kept: stopwordResult.kept,
                    removed: stopwordResult.removed
                },
                spelling: {
                    before: stopwordResult.kept,
                    after: spellingResult.corrected,
                    changes: spellingResult.changes
                }
            },
            final: finalText,
            stats: {
                originalWordCount: original.split(/\s+/).length,
                finalWordCount: spellingResult.corrected.length,
                stopwordsRemoved: stopwordResult.removed.length,
                spellingCorrections: spellingResult.changes.length,
                reductionPercent: Math.round(
                    (1 - spellingResult.corrected.length / Math.max(original.split(/\s+/).length, 1)) * 100
                )
            }
        };
    }
}

// Make available globally for the UI script
window.TextPreprocessor = TextPreprocessor;

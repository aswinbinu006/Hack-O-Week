import { faqs } from './src/data/faqs.js';
import { TFIDFEngine } from './src/engine/tfidf.js';

const engine = new TFIDFEngine(faqs);
const threshold = 0.2;

const queries = [
    "What are the admission requirements?",
    "How much are the fees?",
    "Tell me about hostels",
    "Is there a canteen?",
    "What is the weather like?"
];

queries.forEach(query => {
    const result = engine.findBestMatch(query);
    console.log(`Query: "${query}"`);
    if (result.match && result.score > threshold) {
        console.log(`Matched: "${result.match.question}" (Score: ${result.score.toFixed(4)})`);
        console.log(`Answer: ${result.match.answer}`);
    } else {
        console.log("No match found (Fallback triggered)");
    }
    console.log('---');
});

/**
 * Simple TF-IDF Implementation for FAQ Retrieval
 */

export class TFIDFEngine {
    constructor(documents) {
        this.documents = documents;
        this.idf = {};
        this.vocab = new Set();
        this.docVectors = [];
        this.computeIDF();
        this.computeDocVectors();
    }

    // Basic NLP: Lowercase, remove punctuation, tokenize, and handle plurals/stemming
    preprocess(text) {
        const commonStopwords = new Set(['what', 'is', 'the', 'for', 'how', 'do', 'i', 'are', 'about', 'when', 'is', 'there', 'on', 'can', 'you', 'my', 'the', 'a', 'an']);

        return text
            .toLowerCase()
            .replace(/[^\w\s]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 0 && !commonStopwords.has(word))
            .map(word => {
                // Simple stemming/cleaning for common institute terms
                if (word.endsWith('s')) return word.slice(0, -1); // fees -> fee, hostels -> hostel
                if (word === 'admision' || word === 'ademission') return 'admission';
                return word;
            });
    }

    computeIDF() {
        const numDocs = this.documents.length;
        const wordDocCount = {};

        this.documents.forEach(doc => {
            const words = new Set(this.preprocess(doc.question));
            words.forEach(word => {
                wordDocCount[word] = (wordDocCount[word] || 0) + 1;
                this.vocab.add(word);
            });
        });

        for (const word in wordDocCount) {
            // IDF = log(N / df)
            this.idf[word] = Math.log(numDocs / wordDocCount[word]);
        }
    }

    getVector(text) {
        const words = this.preprocess(text);
        const tf = {};
        words.forEach(word => {
            tf[word] = (tf[word] || 0) + 1;
        });

        const vector = {};
        this.vocab.forEach(word => {
            const tfValue = (tf[word] || 0) / words.length;
            const idfValue = this.idf[word] || 0;
            vector[word] = tfValue * idfValue;
        });

        return vector;
    }

    cosineSimilarity(vec1, vec2) {
        let dotProduct = 0;
        let mag1 = 0;
        let mag2 = 0;

        for (const word in vec1) {
            dotProduct += (vec1[word] || 0) * (vec2[word] || 0);
            mag1 += Math.pow(vec1[word] || 0, 2);
        }

        for (const word in vec2) {
            mag2 += Math.pow(vec2[word] || 0, 2);
        }

        mag1 = Math.sqrt(mag1);
        mag2 = Math.sqrt(mag2);

        if (mag1 === 0 || mag2 === 0) return 0;
        return dotProduct / (mag1 * mag2);
    }

    computeDocVectors() {
        this.docVectors = this.documents.map(doc => this.getVector(doc.question));
    }

    findBestMatch(query) {
        const queryVector = this.getVector(query);
        let maxSim = -1;
        let bestIndex = -1;

        this.docVectors.forEach((docVector, index) => {
            const sim = this.cosineSimilarity(queryVector, docVector);
            if (sim > maxSim) {
                maxSim = sim;
                bestIndex = index;
            }
        });

        return {
            match: bestIndex !== -1 ? this.documents[bestIndex] : null,
            score: maxSim
        };
    }
}

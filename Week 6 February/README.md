# Entity Extractor Tool

A Python-based NLP entity extractor that parses unstructured natural language queries from students and accurately pulls out crucial academic entities using regex and algorithmic keyword normalization.

## 🚀 Key Features

Extracts and maps the following entities from a raw text query to standardized formats:
- **Semester**: Standardizes formats like "5th sem" or "semester 5" into digits (`5`).
- **Branch**: Simplifies both full names and acronyms (e.g., `mechanical` -> `mech`, `computer science` -> `cse`).
- **Year**: Converts descriptors like "third year" into standardized numbering (`3`).
- **Exam Type**: Maps synonyms like "midterm" or "finals" to proper schemas (`mid sem` and `end sem`).
- **Date**: Extracts simple temporal anchors like "tomorrow", "next week", and specific dates like "12 May".

## 🛠️ How to Use

The script can be run interatively in any terminal:

```bash
python entity_extractor.py
```

Once running, type your queries into the terminal. 

**Example Query:**
`"When is the midterm for third year computer science?"`

**Example Output:**
```json
{
  "semester": "",
  "branch": "cse",
  "year": "3",
  "exam_type": "mid sem",
  "date": ""
}
```

## 🔮 Future Scalability

While this script uses robust rule-based logic natively in Python to remain fast and dependency-free:
1. **Fuzzy Text Matching**: External libraries like `thefuzz` can be injected to gracefully handle misspellings and extreme typos.
2. **ML/AI Analysis (spaCy)**: To advance to context-aware named-entity recognition (NER), the rulesets can be expanded into custom-trained grammatical spaCy models.
3. **Frontend Integration via Flask API**: The modular `extract_all_entities(text)` function allows the logic to easily sit behind a lightweight endpoint to interface with web layouts and dashboards. 

import re
import json

def extract_semester(text):
    text = text.lower()
    word_to_num = {
        'one': '1', 'first': '1',
        'two': '2', 'second': '2',
        'three': '3', 'third': '3',
        'four': '4', 'fourth': '4',
        'five': '5', 'fifth': '5',
        'six': '6', 'sixth': '6',
        'seven': '7', 'seventh': '7',
        'eight': '8', 'eighth': '8'
    }
    
    match = re.search(r'\b(\d+)(?:st|nd|rd|th)?\s*sem(?:ester)?\b|\bsem(?:ester)?\s*(\d+)\b', text)
    if match:
        return match.group(1) or match.group(2)
        
    for word, num in word_to_num.items():
        if re.search(fr'\b{word}\b\s*sem(?:ester)?|\bsem(?:ester)?\s*{word}\b', text):
            return num
            
    return ""

def extract_branch(text):
    text = text.lower()
    branch_map = {
        'cse': ['computer science', 'cse', 'cs'],
        'it': ['information technology', 'it'],
        'mech': ['mechanical', 'mech', 'me'],
        'civil': ['civil', 'ce']
    }
    for standard_branch, keywords in branch_map.items():
        for kw in keywords:
            if re.search(fr'\b{re.escape(kw)}\b', text):
                return standard_branch
    return ""

def extract_year(text):
    text = text.lower()
    word_to_num = {
        'one': '1', 'first': '1',
        'two': '2', 'second': '2',
        'three': '3', 'third': '3',
        'four': '4', 'fourth': '4'
    }
    
    match = re.search(r'\b(\d+)(?:st|nd|rd|th)?\s*year\b|\byear\s*(\d+)\b', text)
    if match:
        return match.group(1) or match.group(2)
        
    for word, num in word_to_num.items():
        if re.search(fr'\b{word}\b\s*year\b|\byear\s*{word}\b', text):
            return num
            
    return ""

def extract_exam_type(text):
    text = text.lower()
    exam_map = {
        'mid sem': ['mid sem', 'midterm', 'mid-sem', 'mid semester'],
        'end sem': ['end sem', 'final exam', 'final', 'finals', 'end-sem', 'end semester']
    }
    for standard_exam, keywords in exam_map.items():
        for kw in keywords:
            if re.search(fr'\b{re.escape(kw)}\b', text):
                return standard_exam
    return ""

def extract_date(text):
    match = re.search(r'\b(tomorrow|next\s*week|\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*)\b', text.lower())
    if match:
        return match.group(1)
    return ""

def extract_all_entities(text):
    return {
        "semester": extract_semester(text),
        "branch": extract_branch(text),
        "year": extract_year(text),
        "exam_type": extract_exam_type(text),
        "date": extract_date(text)
    }

def main():
    """
    Test queries to try:
    1. "When is the midterm for third year computer science?"
    2. "I am in 5th sem mech, what is my timetable?"
    3. "When is the final exam for IT tomorrow?"
    4. "Date for civil 2nd year end sem"
    5. "Is there any exam on 12 May for cse sem 6?"
    6. "Schedule for first year next week"
    7. "Tell me the syllabus for 4th year mech end semester"
    8. "mid-sem dates for seventh sem computer science"
    9. "Timetable for CE semester 5"
    10. "When are the finals for information technology 3rd year?"
    11. "I need 1st sem civil notes"
    12. "When is third year mechanical midterm?"
    13. "What happens tomorrow in cse 2nd year?"
    14. "Details about end sem on 10 Oct for ce"
    15. "Can you show me 8th sem civil syllabus?"
    """
    print("=" * 50)
    print("Entity Extractor Interface")
    print("Type 'exit' to quit.")
    print("=" * 50)
    
    while True:
        user_input = input("\nEnter query > ")
        if user_input.strip().lower() in ('exit', 'quit'):
            print("Exiting...")
            break
            
        print("\n--- Output ---")
        print(f"Input: \"{user_input}\"")
        
        result = extract_all_entities(user_input)
        
        print("Extracted Entities:")
        print(json.dumps(result, indent=2))
        print("-" * 50)

if __name__ == "__main__":
    main()

"""
--- FUTURE IMPROVEMENTS & SCALABILITY ---

1. Limitations of Rule-Based Extraction:
   - Rigid structure: Fails on unforeseen typos (e.g., "cmputer science" or "midth term").
   - Maintenance overhead: Requires manual updates to regex and dictionaries for new variants.
   - Context blindness: Cannot easily distinguish between "I like computer science" (general) and "I am in computer science" (entity).

2. How to Improve Extraction:
   - Fuzzy Matching: Use libraries like `thefuzz` to score similarity. If a word is 85% similar to "mechanical", it classifies as "mech" without hardcoding the typo.
   - ML-based NER (spaCy): Train a custom spaCy Pipeline (Named Entity Recognition). It learns grammatical patterns (like "syllabus for [ENTITY]") instead of relying solely on exact matches, providing true context awareness.

3. Converting to a Flask web API:
   By extracting the `extract_all_entities` logic, you can serve this script over the web via a POST endpoint:
   
   from flask import Flask, request, jsonify
   from entity_extractor import extract_all_entities

   app = Flask(__name__)

   @app.route('/extract', methods=['POST'])
   def extract():
       data = request.json
       query = data.get('query', '')
       return jsonify(extract_all_entities(query))

   if __name__ == '__main__':
       app.run(port=5000)
"""

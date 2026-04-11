import re

def detect_intent(text):
    """Detect user intent based on text."""
    text_lower = text.lower()
    if re.search(r'\b(hi|hello|hey)\b', text_lower):
        return "greeting"
    elif "exam" in text_lower:
        return "exam_query"
    else:
        return "unknown"

def extract_entities(text):
    """Basic regex-based entity extraction for testing context persistence."""
    text_lower = text.lower()
    entities = {
        "semester": "",
        "branch": "",
        "year": "",
        "exam_type": "",
        "date": ""
    }
    
    # Extract semester (e.g., "sem 5", "5th sem")
    sem_match = re.search(r'sem(?:ester)?\s*(\d)', text_lower)
    if not sem_match:
        sem_match = re.search(r'(\d)(?:st|nd|rd|th)?\s*sem', text_lower)
    if sem_match:
        entities["semester"] = sem_match.group(1)
        
    # Extract branch (e.g., "cs", "mechanical")
    if re.search(r'\b(cs|cse|computer science)\b', text_lower):
        entities["branch"] = "CSE"
    elif re.search(r'\b(mech|mechanical)\b', text_lower):
        entities["branch"] = "Mechanical"
    elif re.search(r'\b(ce|civil)\b', text_lower):
        entities["branch"] = "Civil"
        
    # Extract exam_type (e.g., "exam", "midsem")
    exam_match = re.search(r'\b(midsem|endsem|finals?|exam)\b', text_lower)
    if exam_match:
        entities["exam_type"] = exam_match.group(1).capitalize()
        
    # Extract year (e.g., "2024")
    year_match = re.search(r'\b(20\d{2})\b', text_lower)
    if year_match:
        entities["year"] = year_match.group(1)
        
    return entities

def update_context(context, new_entities):
    """Updates context with newly extracted entities only if they are not empty."""
    for key, value in new_entities.items():
        # Update if the value is not None and not an empty string
        if value:
            context[key] = value
    return context

def main():
    # Context dictionary to store previous entities
    context = {
        "semester": None,
        "branch": None,
        "year": None,
        "exam_type": None,
        "date": None
    }
    
    print("Welcome to the Entity Extraction Tool.")
    print("Type 'exit' to quit.")
    
    while True:
        try:
            user_input = input("\nEnter query: ")
            
            if user_input.strip().lower() == 'exit':
                print("Exiting extraction tool...")
                break
            
            if user_input.strip().lower() == 'reset':
                for key in context:
                    context[key] = None
                print("Context cleared\n")
                continue
            
            print(f"Input received: {user_input}")
            
            # 2. Extract entities
            extracted_entities = extract_entities(user_input)
            
            # 3. Update context
            update_context(context, extracted_entities)
            
            # 4. Detect intent
            intent = detect_intent(user_input)
            
            # 5. Print smart response
            print("\n--- Response ---")
            print(f"Detected intent: {intent}")
            if intent == "greeting":
                print("Hello! Feel free to ask about exams or schedules.")
            elif intent == "exam_query":
                print("Checking exam details...")
            else:
                print("I'm not quite sure what you mean, but I'll check for any recognizable details.")
            
            if all(not value for value in extracted_entities.values()):
                print("\n[!] No specific entities (semester, branch, year, exam, date) were extracted.")
                print("    Suggestion: Try asking a more detailed query! For example:")
                print("    - 'When is the sem 5 cs midsem exam?'")
                print("    - 'Tell me the exam date for 3rd year mechanical.'")
            else:
                print(f"\nExtracted entities: {extracted_entities}")
            
            # 6. Print context
            print("----------------")
            print(f"Updated context: {context}\n")
            

        except (KeyboardInterrupt, EOFError):
            print("\nExiting extraction tool...")
            break

if __name__ == "__main__":
    main()

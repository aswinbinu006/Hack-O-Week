import re
from exam_data import exam_schedule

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
    """Basic regex-based entity extraction."""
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
        
    # Extract branch (e.g., "cs", "cse") - Normalized to match exam_data.py keys
    if re.search(r'\b(cs|cse|computer science)\b', text_lower):
        entities["branch"] = "CSE"
        
    # Extract exam_type (e.g., "midsem", "endsem") - Normalized to match exam_data.py keys
    if re.search(r'\b(midsem|mid[ -]sem)\b', text_lower):
        entities["exam_type"] = "mid sem"
    elif re.search(r'\b(endsem|end[ -]sem|finals?)\b', text_lower):
        entities["exam_type"] = "end sem"
        
    # Extract year (e.g., "2024")
    year_match = re.search(r'\b(20\d{2})\b', text_lower)
    if year_match:
        entities["year"] = year_match.group(1)
        
    return entities

def update_context(context, new_entities):
    """Updates context with newly extracted entities only if they are not empty."""
    for key, value in new_entities.items():
        if value:
            context[key] = value
    return context

def get_exam_info(context):
    """Fetch exam date from exam_schedule based on context."""
    branch = context.get("branch")
    semester = context.get("semester")
    exam_type = context.get("exam_type")
    
    # Safe dictionary access
    try:
        # Check if all keys exist in hierarchy
        if branch in exam_schedule:
            branch_data = exam_schedule[branch]
            if semester in branch_data:
                sem_data = branch_data[semester]
                if exam_type in sem_data:
                    return sem_data[exam_type]
    except Exception:
        return None
    return None

def main():
    # Context dictionary to store previous entities
    context = {
        "semester": None,
        "branch": None,
        "year": None,
        "exam_type": None,
        "date": None
    }
    
    print("Welcome to the Exam Info Chatbot.")
    print("Type 'exit' to quit.")
    
    while True:
        try:
            user_input = input("\nEnter query: ")
            
            if user_input.strip().lower() in ['exit', 'quit']:
                break
            
            if user_input.strip().lower() == 'reset':
                for key in context:
                    context[key] = None
                print("Context cleared")
                continue
            
            # Step 2 & 4: Import and Logic
            extracted_entities = extract_entities(user_input)
            context = update_context(context, extracted_entities)
            intent = detect_intent(user_input)
            
            # Greeting intent detection - Still kept
            if intent == "greeting" and not any(extracted_entities.values()):
                print("Hello! How can I help you with exam info?")
                continue
            
            # Step 5: Handle missing info
            if not context.get("branch"):
                print("Which branch?")
            elif not context.get("semester"):
                print("Which semester?")
            elif not context.get("exam_type"):
                print("mid sem or end sem?")
            else:
                # Step 4: Call get_exam_info
                date = get_exam_info(context)
                
                branch = context["branch"]
                semester = context["semester"]
                exam_type = context["exam_type"]
                
                if date:
                    # Step 4.2: Print formatted info
                    print(f"{branch} Sem {semester} {exam_type} exam is on {date}")
                else:
                    # Step 4.3: If data not found
                    print("No data found. Please refine your query.")

        except (KeyboardInterrupt, EOFError):
            break

if __name__ == "__main__":
    main()

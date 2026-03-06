import os
import sys
import json
import joblib

# Setup paths to import project modules
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(os.path.join(current_dir, 'src'))

# Import from project modules
from src.preprocessor import preprocess_text
from src.intent_classifier import classify_intent, get_response

def run_cli_chatbot():
    """
    Main loop for the interactive SIT Nagpur student query system.
    """
    base_dir = os.path.dirname(os.path.abspath(__file__))
    model_file = os.path.join(base_dir, 'data', 'intent_classifier.pkl')
    responses_file = os.path.join(base_dir, 'data', 'responses.json')
    
    # Check if the model exists, if not, offer to train it
    if not os.path.exists(model_file):
        print("SIT Nagpur Intent Classifier Model not found. Initializing training...")
        from src.model_trainer import train_intent_model
        csv_file = os.path.join(base_dir, 'data', 'queries.csv')
        train_intent_model(csv_file, model_file)
        print("\nModel trained successfully!\n")
    
    print("=" * 60)
    print("    WELCOME TO THE SIT NAGPUR AI ASSISTANT (CLI MODE)")
    print("=" * 60)
    print("Ask me about:")
    print("- Admission requirements & SITEEE")
    print("- Fee structure & Domicile concessions")
    print("- B.Tech Specializations (AI/ML, Data Science, etc.)")
    print("- Hostel facilities & Mess menu")
    print("- Placements & Recruiters")
    print("- Campus location & Contact details")
    print("-" * 60)
    print("Type 'exit' to quit.")
    print("-" * 60)
    
    while True:
        try:
            user_input = input("\nYou: ").strip()
            if not user_input:
                continue
            
            if user_input.lower() in ['exit', 'quit', 'bye']:
                print("Thank you for using SIT Nagpur Assistant. Goodbye!")
                break
            
            # 1. Classify the intent
            predicted_intent = classify_intent(user_input, model_file)
            
            # 2. Get the response
            answer = get_response(predicted_intent, responses_file)
            
            # Display results
            print(f"\n[AI] Identified Intent: {predicted_intent}")
            print("-" * 40)
            print(answer)
            print("-" * 40)
            
        except KeyboardInterrupt:
            print("\nExiting...")
            break
        except Exception as e:
            print(f"An error occurred: {e}")

if __name__ == "__main__":
    run_cli_chatbot()

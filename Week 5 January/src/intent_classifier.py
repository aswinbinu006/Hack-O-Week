import os
import sys
import joblib
import pandas as pd
import json

# Add parent directory to path to import preprocessor
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from src.preprocessor import preprocess_text

def classify_intent(query, model_path):
    """
    Given a query, predict the intent category.
    """
    model = joblib.load(model_path)
    # Preprocess input query
    clean_query = preprocess_text(query)
    # Predict
    intent = model.predict([clean_query])[0]
    return intent

def get_response(intent, response_map_path):
    """
    Get the predefined response for a predicted intent.
    """
    with open(response_map_path, 'r') as f:
        responses = json.load(f)
    return responses.get(intent, "Sorry, I don't have information on that.")

if __name__ == "__main__":
    # Check if we are running in the context of the script or as a module
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    model_file = os.path.join(base_dir, 'data', 'intent_classifier.pkl')
    responses_file = os.path.join(base_dir, 'data', 'responses.json')
    
    # Simple CLI Test for quick classification
    if len(sys.argv) > 1:
        user_query = " ".join(sys.argv[1:])
        intent = classify_intent(user_query, model_file)
        response = get_response(intent, responses_file)
        
        print("-" * 40)
        print(f"Query: {user_query}")
        print(f"Predicted Intent: {intent}")
        print(f"Response:\n{response}")
        print("-" * 40)
    else:
        print("Usage: python intent_classifier.py [your query]")

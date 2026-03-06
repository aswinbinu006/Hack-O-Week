from flask import Flask, request, jsonify, render_template
import os
import sys
import joblib
import json

# Setup paths to import project modules
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(os.path.join(current_dir, 'src'))

from src.preprocessor import preprocess_text
from src.intent_classifier import classify_intent, get_response

app = Flask(__name__)

# Paths to data
base_dir = os.path.dirname(os.path.abspath(__file__))
model_file = os.path.join(base_dir, 'data', 'intent_classifier.pkl')
responses_file = os.path.join(base_dir, 'data', 'responses.json')

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    query = data.get('query', '')
    
    if not query:
        return jsonify({'error': 'No query provided'}), 400
    
    # Check if model exists
    if not os.path.exists(model_file):
        return jsonify({'error': 'Model not trained'}), 500
    
    # 1. Classify the intent
    predicted_intent = classify_intent(query, model_file)
    
    # 2. Get the response
    answer = get_response(predicted_intent, responses_file)
    
    return jsonify({
        'intent': predicted_intent,
        'response': answer
    })

if __name__ == '__main__':
    # Force training if model is missing
    if not os.path.exists(model_file):
        from src.model_trainer import train_intent_model
        csv_file = os.path.join(base_dir, 'data', 'queries.csv')
        train_intent_model(csv_file, model_file)
    
    app.run(debug=True, port=5000)

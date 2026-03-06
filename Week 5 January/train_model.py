import os
import sys

# Ensure current directory is in path
sys.path.append(os.path.abspath(os.path.dirname(__file__)))

try:
    from src.model_trainer import train_intent_model
except ImportError as e:
    print(f"Import Error: {e}")
    sys.exit(1)

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.abspath(__file__))
    csv_file = os.path.join(base_dir, 'data', 'queries.csv')
    model_file = os.path.join(base_dir, 'data', 'intent_classifier.pkl')
    
    train_intent_model(csv_file, model_file)

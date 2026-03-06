import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report
import joblib
import os
import sys

# Add parent directory to path to import preprocessor
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from src.preprocessor import preprocess_text

def train_intent_model(csv_path, model_save_path):
    """
    Train a Naive Bayes classifier on the student query dataset.
    """
    print(f"Loading dataset from {csv_path}...")
    df = pd.read_csv(csv_path)
    
    # 1. Preprocess the queries
    print("Preprocessing data...")
    df['clean_query'] = df['query'].apply(preprocess_text)
    
    # 2. Features and Labels
    X = df['clean_query']
    y = df['intent']
    
    # Split for evaluation (if dataset is large enough)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # 3. Build a pipeline (TF-IDF Vectorizer + Naive Bayes Classifier)
    print("Bulding pipeline and training model...")
    model = Pipeline([
        ('tfidf', TfidfVectorizer()),
        ('clf', MultinomialNB())
    ])
    
    model.fit(X_train, y_train)
    
    # 4. Evaluate the model
    print("\nModel Evaluation:")
    y_pred = model.predict(X_test)
    print(classification_report(y_test, y_pred))
    
    # 5. Train on FULL dataset for final model
    print("Training final model on full dataset...")
    model.fit(X, y)
    
    # 6. Save the model
    print(f"Saving model to {model_save_path}...")
    joblib.dump(model, model_save_path)
    print("Done.")

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    csv_file = os.path.join(base_dir, 'data', 'queries.csv')
    model_file = os.path.join(base_dir, 'data', 'intent_classifier.pkl')
    
    train_intent_model(csv_file, model_file)

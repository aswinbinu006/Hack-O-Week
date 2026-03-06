# Student Query Intent Classification System

A machine learning-based system to automatically identify the intent of student queries and route them to the appropriate response modules.

## Features
- **7 Intent Categories**: Admission, Examination, Timetable, Hostel, Scholarships, Fees, and Contact Information.
- **NLP Preprocessing**: Custom tokenization, stopword removal, and punctuation cleaning.
- **Machine Learning**: TF-IDF vectorization with a Naive Bayes classifier.
- **Interactive Interfaces**:
  - **CLI**: `python app.py` for terminal-based interaction.
  - **Web**: `python web_app.py` for a premium browser-based interface.

## Project Structure
- `data/`: Contains the training dataset (`queries.csv`), the response map (`responses.json`), and the trained model (`intent_classifier.pkl`).
- `src/`: Python source code for data preprocessing, model training, and real-time classification.
- `templates/`: HTML templates for the web interface.
- `app.py`: Main CLI entry point.
- `web_app.py`: Main Web application entry point.
- `train_model.py`: Script to retrain the model.

## Installation
1. Install dependencies:
   ```bash
   pip install scikit-learn pandas joblib flask flask-cors
   ```
2. Train the model (if not already trained):
   ```bash
   python train_model.py
   ```

## Usage
### CLI Mode
```bash
python app.py
```

### Web Mode
1. Start the Flask server:
   ```bash
   python web_app.py
   ```
2. Open your browser at `http://localhost:5000`.

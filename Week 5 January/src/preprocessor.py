import string
import re

class TextPreprocessor:
    def __init__(self):
        # Common English stopwords - reduced set compared to standard NLTK to retain more intent
        self.stopwords = {
            'my', 'myself', 'ours', 'ourselves', 'your', 'yours', 'yourself', 'yourselves',
            'him', 'his', 'himself', 'her', 'hers', 'herself', 'its', 'itself', 'them', 
            'their', 'theirs', 'themselves', 'this', 'that', 'these', 'those', 'am', 'is', 
            'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'having',
            'do', 'does', 'did', 'doing', 'a', 'an', 'the', 'and', 'as', 'until', 'while',
            'of', 'at', 'by', 'for', 'with', 'about', 'against', 'between', 'into', 'through', 
            'during', 'before', 'after', 'above', 'below', 'to', 'from', 'up', 'down', 'in', 
            'out', 'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once'
        }

        # Abbreviation & common misspelling dictionary tailored for SIT Nagpur
        self.spelling_map = {
            'plz': 'please', 'pls': 'please', 'info': 'information',
            'u': 'you', 'ur': 'your', 'r': 'are', 'k': 'okay', 'ok': 'okay',
            'dept': 'department', 'sem': 'semester', 'prof': 'professor',
            'exam': 'exam', 'exams': 'exams', 'lib': 'library',
            'uni': 'university', 'univ': 'university', 'sched': 'schedule',
            'addmission': 'admission', 'admision': 'admission',
            'scholrship': 'scholarship', 'scholership': 'scholarship',
            'attendence': 'attendance', 'attendace': 'attendance',
            'placement': 'placement', 'placements': 'placements',
            'hostel': 'hostel', 'fees': 'fees', 'fee': 'fee'
        }

    def preprocess(self, text):
        if not text:
            return ""
            
        # 1. Lowercase
        text = text.lower()
        
        # 2. Tokenize (split on whitespace and keep words)
        tokens = re.findall(r'\b\w+\b', text)
        
        # 3. Spelling & abbreviation normalization
        normalized_tokens = [self.spelling_map.get(token, token) for token in tokens]
        
        # 4. Remove stopwords
        filtered_tokens = [token for token in normalized_tokens if token not in self.stopwords]
        
        return " ".join(filtered_tokens)

# Functional wrapper for compatibility with TfidfVectorizer apply
def preprocess_text(text):
    return TextPreprocessor().preprocess(text)

if __name__ == "__main__":
    tp = TextPreprocessor()
    test_query = "What is the fee structure for B.Tech at SIT Nagpur?"
    print(f"Original: {test_query}")
    print(f"Preprocessed: {tp.preprocess(test_query)}")

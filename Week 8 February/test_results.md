# Entity Extractor - Validation & Tests

## Flow Implemented
The script strictly follows modular execution in this precise order:
1. **Take Input**: Capture user's raw string.
2. **Extract Entities**: Scrape entity slots (`semester`, `branch`, `year`, `exam_type`, `date`) via Regex.
3. **Update Context**: Memorize non-empty values into session memory.
4. **Detect Intent**: Classify input as `greeting`, `exam_query`, or `unknown`.
5. **Print Smart Response**: Announce the intent correctly, including smart fallback guidance if the required entities were not found.
6. **Print Context**: Showcase the current memory state to prove session persistence.

---

## Test Cases Executed

The tool was fed the following input sequence and behaved exactly as expected:

### 1. Simple Greetings
> **Input:** `hi` (and later `hello`)
* **Detected intent:** `greeting`
* **Response:** "Hello! Feel free to ask about exams or schedules."
* **Result:** Fallback message naturally fired indicating 0 entities were given. Memory remained blank.

### 2. Full Query
> **Input:** `sem 5 cs exam`
* **Detected intent:** `exam_query`
* **Response:** "Checking exam details..."
* **Result:** Successfully extracted `{semester: '5', branch: 'CSE', exam_type: 'Exam'}` and populated the context.

### 3. Contextual Follow-up
> **Input:** `what about sem 6`
* **Detected intent:** `unknown` (Does not explicitly say exam or greeting)
* **Response:** "I'm not quite sure what you mean, but I'll check for any recognizable details."
* **Result:** Extracted `{semester: '6'}`. **Crucially, the context updated `semester` but inherently remembered `CSE` and `Exam` from the previous query!**

### 4. Noise Handling
> **Input:** `random sentence` 
> **Input:** `bhai kya scene hai`
* **Detected intent:** `unknown`
* **Result:** Gracefully handled by the system. Emits the exact helpful fallback requesting the user to be more specific, keeping the script robust without crashing. Context remained securely preserved from the prior queries.

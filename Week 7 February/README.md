# Entity Extractor Tool

A Python-based command-line interactive tool designed to extract key entities from user queries while maintaining persistent conversational context.

## Overview

The `entity_extractor.py` script continuously prompts for user input and employs regular expressions to extract key entities. It intelligently updates and preserves these entities as "context" across multiple queries, allowing follow-up queries to overwrite specific parameters without losing previously defined ones.

## Getting Started

1. Open your terminal in this directory.
2. Run the script using Python:
   ```bash
   python entity_extractor.py
   ```

## Supported Entities

The current extraction logic recognizes the following details:
- **Semester**: Matches patterns like `sem 5`, `5th sem`, `semester 6`.
- **Branch**: Matches shorthand and full forms like `cs`, `cse`, `computer science`, `mechanical`, `mech`, `civil`.
- **Exam Type**: Matches `midsem`, `endsem`, `exam`, `finals`.
- **Year**: Recognizes 4-digit years like `2024`.
- **Date**: Supported in the context object for future timestamp implementations.

## Key Features

- **Context-Aware Persistence**: When a new query is submitted, naturally extracted entities update existing fields while persisting other previous data.
    - *Query 1:* `"sem 5 cs exam"` saves *Semester* `5`, *Branch* `CS`, *Exam Type* `Exam`.
    - *Query 2:* Type `"what about sem 6"` and it overrides the *Semester* to `6`, keeping your context aware of the branch and exam type!
- **Reset Functionality**: Simply type `reset` in the console prompt to instantly wipe out the stored context and start fresh.
- **Exit Command**: Type `exit` to cleanly terminate the program execution.

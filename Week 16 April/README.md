# Student Performance Data Cleaning Pipeline 🎓

This project provides a robust, modular Python pipeline for cleaning "dirty" student performance datasets. It automates the handling of missing values, duplicates, inconsistent text data, and outliers to produce high-quality data ready for analysis.

## Dataset Source
The original dataset used in this project is sourced from Kaggle:
🔗 [Student Performance Dirty Dataset](https://www.kaggle.com/datasets/kavehshahhosseini/student-performance-dirty-dataset)

## Project Structure
- `student_data_cleaning.py`: The main Python script containing the data cleaning logic.
- `student_data.csv`: The raw, "dirty" dataset.
- `cleaned_student_data.csv`: The final, processed dataset produced by the pipeline.

## Features
- **Standardization**: Converts column names to a uniform format (lowercase, no spaces).
- **Missing Value Imputation**: Fills numeric gaps with means and categorical gaps with modes.
- **Duplicate Removal**: Identifies and removes redundant rows.
- **Text Normalization**: Fixes inconsistent formatting in categorical fields (e.g., "yes"/"YES" -> "Yes").
- **Outlier Management**: Uses the IQR method to clip extreme values.

## How to Run
1. Ensure you have `pandas` and `numpy` installed.
2. Place your raw data as `student_data.csv` in the project directory.
3. Run the cleaning script:
   ```bash
   python student_data_cleaning.py
   ```


# 🏠 House Price Prediction System

A Machine Learning-based web application that predicts residential property prices in Indian cities based on property features and location details.

## 📌 Project Overview

The House Price Prediction System uses Machine Learning to estimate house prices based on various parameters such as city, locality, property type, BHK, property size, furnishing status, parking, and nearby facilities.

The project combines a trained Machine Learning model with a Flask backend and a React frontend to provide an interactive price prediction experience.

## 🚀 Features

- Predict house prices using Machine Learning.
- Support for multiple Indian cities.
- Property details input through an interactive form.
- Flask REST API for model integration.
- React-based responsive user interface.
- Real-time prediction results.
- Input validation and error handling.

## 🛠️ Technologies Used

### Machine Learning
- Python
- Pandas
- NumPy
- Scikit-learn
- Joblib
- Matplotlib
- Seaborn

### Backend
- Flask
- Flask-CORS
- REST API

### Frontend
- React.js
- Tailwind CSS
- Axios
- Vite

## 📂 Project Structure

house-price-prediction/
│
├── backend/
│   ├── dataset/
│   ├── notebooks/
│   ├── models/
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md

## ⚙️ Installation and Setup

### 1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

cd house-price-prediction

### 2. Setup Backend

cd backend

pip install -r requirements.txt

python app.py

The Flask backend will run at:

http://127.0.0.1:5000

### 3. Setup Frontend

Open another terminal:

cd frontend

npm install

npm run dev

Open the local URL displayed by Vite in your browser.

## 🧠 Machine Learning Workflow

1. Data Collection
2. Data Inspection
3. Data Cleaning and Preprocessing
4. Exploratory Data Analysis
5. Model Training
6. Model Evaluation
7. Best Model Selection
8. Model Saving using Joblib
9. Flask API Integration
10. React Frontend Integration

## 📊 Model Evaluation

The models evaluated include:

- Linear Regression
- Decision Tree Regressor
- Random Forest Regressor

Evaluation metrics:

- Mean Absolute Error (MAE)
- Root Mean Squared Error (RMSE)
- R² Score

## 🔮 Future Improvements

- Dynamic locality selection.
- Interactive price visualizations.
- Prediction history.
- Online deployment.
- Improved model performance.

## ⚠️ Disclaimer

This project is developed for educational purposes. Predictions are estimates generated from the training dataset and should not be treated as actual property valuations or financial advice.

## 👩‍💻 Author

NUPUR DIMRI

GitHub: GitHub: [NupurDimri](https://github.com/NupurDimri)

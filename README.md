# Intelligent Traffic Assistant – AI-Powered Smart City Mobility App

A production-ready smart traffic assistant app built with Flutter and FastAPI, featuring AI-driven traffic prediction and emergency vehicle routing.

## 🎯 Project Goal
- Avoid traffic congestion with real-time AI insights.
- Get optimal routes based on current and predicted traffic.
- Simulate emergency vehicle priority routing.
- Predict future traffic conditions (30-60 mins).

## 🚀 Tech Stack
- **Frontend:** Flutter (Mobile/Laptop)
- **Backend:** FastAPI (Python)
- **AI/ML:** Scikit-learn (Random Forest for prediction)
- **Database:** PostgreSQL / MongoDB (Schema provided)
- **Maps:** Google Maps API

## 📱 Features
- **Live Traffic Map:** Real-time traffic overlay with dark mode theme.
- **Route Planner:** Multiple route options with ETA and distance.
- **AI Dashboard:** Congestion forecasting and smart suggestions.
- **Emergency Mode:** Priority routing simulation for emergency vehicles.
- **Alerts:** Push notifications for accidents and road closures.

## 🛠️ Setup Instructions

### Backend
1. Navigate to `backend/`
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Run the server: `uvicorn app.main:app --reload`

### Frontend
1. Navigate to `frontend/`
2. Ensure Flutter is installed: `flutter doctor`
3. Get packages: `flutter pub get`
4. Run the app: `flutter run`

## 🤖 AI/ML Modules
The system uses a Random Forest Classifier to predict congestion levels based on:
- Time of day
- Day of the week
- Geographic location (Lat/Lon)
- Historical traffic patterns

## 📂 Project Structure
```
.
├── backend/            # FastAPI Backend
│   ├── app/            # API logic
│   ├── ml/             # AI/ML models
│   └── requirements.txt
├── frontend/           # Flutter Mobile App
│   ├── lib/            # Dart code
│   └── pubspec.yaml
├── docs/               # Documentation
└── scripts/            # Setup scripts
```

## 📄 License
MIT License

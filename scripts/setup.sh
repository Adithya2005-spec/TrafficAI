#!/bin/bash

echo "🚀 Setting up Intelligent Traffic Assistant..."

# Backend setup
echo "📦 Setting up Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

# Frontend setup
echo "📱 Setting up Frontend..."
cd frontend
# Note: Requires Flutter SDK installed locally
# flutter pub get
cd ..

echo "✅ Setup complete!"
echo "To run backend: cd backend && source venv/bin/activate && uvicorn app.main:app --reload"
echo "To run frontend: cd frontend && flutter run"

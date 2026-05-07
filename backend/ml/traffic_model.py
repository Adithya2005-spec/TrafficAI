import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import pickle
import os

class TrafficPredictor:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100)
        self.is_trained = False

    def train_mock_data(self):
        # Mock data: [hour, day_of_week, latitude, longitude]
        # Target: 0: Low, 1: Medium, 2: High
        X = np.random.rand(1000, 4)
        X[:, 0] = np.random.randint(0, 24, 1000) # Hour
        X[:, 1] = np.random.randint(0, 7, 1000)  # Day of week
        
        y = np.random.randint(0, 3, 1000)
        
        self.model.fit(X, y)
        self.is_trained = True
        
    def predict(self, hour, day_of_week, lat, lon):
        if not self.is_trained:
            self.train_mock_data()
        
        features = np.array([[hour, day_of_week, lat, lon]])
        prediction = self.model.predict(features)[0]
        probabilities = self.model.predict_proba(features)[0]
        
        labels = ["Low", "Medium", "High"]
        return {
            "congestion_level": labels[prediction],
            "confidence": float(np.max(probabilities)),
            "trends": {
                "next_30_mins": labels[np.random.randint(0, 3)],
                "next_60_mins": labels[np.random.randint(0, 3)]
            }
        }

predictor = TrafficPredictor()

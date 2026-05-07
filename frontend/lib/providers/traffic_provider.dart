import 'package:flutter/material.dart';

class TrafficProvider with ChangeNotifier {
  bool _isLoading = false;
  String _congestionLevel = "Low";
  
  bool get isLoading => _isLoading;
  String get congestionLevel => _congestionLevel;

  void setCongestion(String level) {
    _congestionLevel = level;
    notifyListeners();
  }

  void setLoading(bool value) {
    _isLoading = value;
    notifyListeners();
  }
}

import 'package:flutter/material.dart';

class AlertsScreen extends StatelessWidget {
  const AlertsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Alerts & Notifications")),
      body: ListView(
        padding: const EdgeInsets.all(10),
        children: [
          _buildAlertTile("Accident Reported", "Heavy congestion on 5th Ave due to a minor accident.", "2 mins ago", Icons.warning, Colors.red),
          _buildAlertTile("Road Closure", "Broadway closed for maintenance until 5 PM.", "15 mins ago", Icons.block, Colors.orange),
          _buildAlertTile("Traffic Update", "Traffic clearing up on the Expressway.", "1 hour ago", Icons.info, Colors.blue),
        ],
      ),
    );
  }

  Widget _buildAlertTile(String title, String desc, String time, IconData icon, Color color) {
    return Card(
      color: Colors.white.withOpacity(0.05),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: color.withOpacity(0.2),
          child: Icon(icon, color: color),
        ),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text(desc),
        trailing: Text(time, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      ),
    );
  }
}

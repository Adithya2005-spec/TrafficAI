import 'package:flutter/material.dart';

class RoutePlannerScreen extends StatelessWidget {
  const RoutePlannerScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("Route Planner"),
        backgroundColor: Colors.transparent,
        elevation: 0,
      ),
      body: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          children: [
            _buildLocationInput("Starting Point", Icons.my_location),
            const SizedBox(height: 10),
            _buildLocationInput("Destination", Icons.location_on),
            const SizedBox(height: 30),
            Expanded(
              child: ListView(
                children: [
                  _buildRouteOption("Fastest", "12 mins", "5.2 km", Colors.green),
                  _buildRouteOption("Eco-friendly", "15 mins", "4.8 km", Colors.blue),
                  _buildRouteOption("Avoid Traffic", "18 mins", "6.5 km", Colors.orange),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildLocationInput(String hint, IconData icon) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 15),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.1),
        borderRadius: BorderRadius.circular(10),
      ),
      child: TextField(
        decoration: InputDecoration(
          hintText: hint,
          border: InputBorder.none,
          icon: Icon(icon, color: const Color(0xFF00E5FF)),
        ),
      ),
    );
  }

  Widget _buildRouteOption(String title, String time, String dist, Color color) {
    return Card(
      color: Colors.white.withOpacity(0.05),
      margin: const EdgeInsets.only(bottom: 15),
      child: ListTile(
        leading: Icon(Icons.directions_car, color: color),
        title: Text(title),
        subtitle: Text("$time • $dist"),
        trailing: const Icon(Icons.arrow_forward_ios, size: 16),
        onTap: () {},
      ),
    );
  }
}

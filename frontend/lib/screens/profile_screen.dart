import 'package:flutter/material.dart';

class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Profile")),
      body: Column(
        children: [
          const SizedBox(height: 30),
          const CircleAvatar(
            radius: 50,
            backgroundColor: Color(0xFF00E5FF),
            child: Icon(Icons.person, size: 50, color: Colors.black),
          ),
          const SizedBox(height: 20),
          const Text("Smart Citizen", style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
          const Text("admin@smartcity.com", style: TextStyle(color: Colors.grey)),
          const SizedBox(height: 30),
          _buildProfileOption(Icons.history, "Route History"),
          _buildProfileOption(Icons.star, "Gamification Rewards"),
          _buildProfileOption(Icons.settings, "Settings"),
          _buildProfileOption(Icons.help, "Help & Support"),
          const Spacer(),
          Padding(
            padding: const EdgeInsets.all(20.0),
            child: ElevatedButton(
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.red.withOpacity(0.8),
                minimumSize: const Size(double.infinity, 50),
              ),
              onPressed: () {},
              child: const Text("Logout"),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildProfileOption(IconData icon, String title) {
    return ListTile(
      leading: Icon(icon, color: const Color(0xFF00E5FF)),
      title: Text(title),
      trailing: const Icon(Icons.arrow_forward_ios, size: 16),
      onTap: () {},
    );
  }
}

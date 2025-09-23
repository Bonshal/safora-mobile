
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, Cloud, Droplets, Hospital, MapPin, Phone, Shield, Users, Wind } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafetyAlerts } from '../components/dashboard/SafetyAlerts';
import { CircularScoreMeter } from '../components/ui/CircularScoreMeter';

export function TouristDashboardScreen() {
  const [currentLocation] = useState('Mawsynram, Meghalaya');
  const [safetyScore] = useState(4); // Current safety score
  
  // Weather data (same as in WeatherAirQuality component)
  const weatherData = {
    temperature: 24,
    humidity: 68,
    condition: 'Partly cloudy',
    visibility: '10 km',
    airQuality: 'Good',
    AQI: 90
  };

  return (
    <View className="flex-1 bg-fintech-bg-light">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header Section with Gradient */}
        <LinearGradient
          colors={['#0f766e', '#14b8a6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="px-6 pt-16 pb-10"
        >
          <View className="flex-row items-center justify-between mb-8">
            <View>
              <Text className="text-white text-2xl font-bold">Safora</Text>
              <View className="flex-row items-center mt-2">
                <MapPin size={16} color="rgba(255,255,255,0.8)" />
                <Text className="text-white/80 text-base ml-2 font-medium">{currentLocation}</Text>
              </View>
            </View>
            <View className="bg-red-500 flex justify-center p-3 rounded-2xl backdrop-blur-sm">
              <Bell size={24} color="white" />
              <Text className="text-white">SOS</Text>
            </View>
          </View>

          {/* Main Balance Card */}
          <View className="bg-white/15 flex-row items-center justify-between backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg overflow-visible">
            <View className="flex-1 pr-4">
              <Text className="text-white text-lg font-semibold mb-3">Travel Safety Score</Text>
              <Text className="text-white/80 text-sm font-medium">Current location safety rating</Text>
            </View>
            
            {/* Circular Score Meter */}
            <View className="items-center justify-center" style={{ minWidth: 120, minHeight: 120 }}>
              <CircularScoreMeter score={safetyScore} size={100} strokeWidth={6} />
            </View>
          </View>

          {/* Action Buttons */}
          <View className="flex-row gap-4 mt-6">
            {/* Weather Data Button */}
            <TouchableOpacity className="bg-white/90 flex-1 px-4 py-4 rounded-2xl backdrop-blur-sm">
              <View className="flex-row items-center gap-2 mb-2">
                <Cloud size={16} color="#0f766e" />
                <Text className="font-semibold text-sm" style={{ color: "#0f766e" }}>Weather</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="font-bold text-lg" style={{ color: "#0f766e" }}>{weatherData.temperature}°C</Text>
                <View className="flex-row items-center gap-1">
                  <Droplets size={12} color="#6b7280" />
                  <Text className="text-xs text-gray-600">{weatherData.humidity}%</Text>
                </View>
              </View>
              <Text className="text-xs text-gray-600 mt-1">{weatherData.condition}</Text>
            </TouchableOpacity>
            
            {/* Emergency Button */}
            <TouchableOpacity className="bg-white/90 flex-1 px-4 py-4 rounded-2xl backdrop-blur-sm">
              <View className="flex-row items-center gap-2 mb-2">
                <Wind size={16} color="#0f766e" />
                <Text className="font-semibold text-sm" style={{ color: "#0f766e" }}>Air Quality</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="font-bold text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">{weatherData.airQuality}</Text>
                <Text className="text-xs text-gray-600">AQI: {weatherData.AQI}</Text>
              </View>
              <Text className="text-xs text-gray-600 mt-1">Visibility: {weatherData.visibility}</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        {/* Quick Actions */}
        <View className="px-6 -mt-6 mb-8">
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
            <Text className="text-fintech-text-primary text-xl font-bold mb-6">Quick Actions</Text>
            <View className="flex-row justify-between mb-6">
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-fintech-teal/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <MapPin size={28} color="#0f766e" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Nearby</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-purple-500/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <Users size={28} color="#8B5CF6" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Groups</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-blue-500/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <Shield size={28} color="#3B82F6" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Police</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-red-500/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <Hospital size={28} color="#EF4444" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Hospital</Text>
              </TouchableOpacity>
            </View>
            
            {/* Emergency Hotline */}
            <TouchableOpacity className="flex-row items-center justify-between p-4 rounded-2xl bg-gray-900">
              <View className="flex-row items-center flex-1">
                <View className="p-3 rounded-xl mr-4 bg-gray-700">
                  <Phone size={20} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="font-semibold text-white text-base">Emergency Hotline</Text>
                  <Text className="text-gray-300 text-sm">24/7 • Call 112</Text>
                </View>
              </View>
              <View className="p-3 rounded-full bg-red-500">
                <Phone size={18} color="white" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Modern Card Grid */}
        <View className="px-5 space-y-4">
          {/* Safety Overview Card */}
          <View className="bg-fintech-bg-card rounded-3xl p-5 shadow-sm border border-fintech-border">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-fintech-text-primary text-xl font-bold">Safety Overview</Text>
              <TouchableOpacity>
                <Text className="text-fintech-teal font-bold text-base">View All</Text>
              </TouchableOpacity>
            </View>
            <SafetyAlerts />
          </View>

        
       

          {/* Location Services Card */}
          {/* <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
            <Text className="text-fintech-text-primary text-xl font-bold mb-6">Location Services</Text>
            <LocationMap currentLocation={currentLocation} />
          </View> */}
        </View>
      </ScrollView>
    </View>
  );
}

export default TouristDashboardScreen;

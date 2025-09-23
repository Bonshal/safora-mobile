
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, CreditCard, DollarSign, MapPin, Plus, TrendingUp, Users } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { EmergencyServices } from '../components/dashboard/EmergencyServices';
import { LocationMap } from '../components/dashboard/LocationMap';
import { SafetyAlerts } from '../components/dashboard/SafetyAlerts';
import { WeatherAirQuality } from '../components/dashboard/WeatherAirQuality';

interface TouristDashboardScreenProps {
  navigation?: any;
}

export function TouristDashboardScreen({ navigation }: TouristDashboardScreenProps) {
  const [currentLocation] = useState('Mawsynram, Meghalaya');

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
              <Text className="text-white text-2xl font-bold">Welcome to Safora 👋</Text>
              <View className="flex-row items-center mt-2">
                <MapPin size={16} color="rgba(255,255,255,0.8)" />
                <Text className="text-white/80 text-base ml-2 font-medium">{currentLocation}</Text>
              </View>
            </View>
            <TouchableOpacity className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
              <Bell size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Main Balance Card */}
          <View className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
            <Text className="text-white/90 text-lg font-semibold mb-3">Travel Safety Score</Text>
            <Text className="text-white text-4xl font-bold mb-6">8.7/10</Text>
            
            <View className="flex-row items-center justify-between">
              <TouchableOpacity className="bg-white/25 flex-row items-center px-6 py-3 rounded-2xl backdrop-blur-sm">
                <Plus size={18} color="white" />
                <Text className="text-white font-bold ml-2 text-base">Plan Trip</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-white/25 flex-row items-center px-6 py-3 rounded-2xl backdrop-blur-sm">
                <TrendingUp size={18} color="white" />
                <Text className="text-white font-bold ml-2 text-base">Emergency</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
        {/* Quick Actions */}
        <View className="px-6 -mt-6 mb-8">
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
            <Text className="text-fintech-text-primary text-xl font-bold mb-6">Quick Actions</Text>
            <View className="flex-row justify-between">
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-fintech-teal/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <MapPin size={28} color="#0f766e" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Nearby</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-blue-500/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <CreditCard size={28} color="#3B82F6" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Travel Card</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-purple-500/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <Users size={28} color="#8B5CF6" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Groups</Text>
              </TouchableOpacity>
              <TouchableOpacity className="items-center flex-1">
                <View className="bg-orange-500/10 p-4 rounded-2xl mb-3 w-16 h-16 items-center justify-center">
                  <DollarSign size={28} color="#F97316" />
                </View>
                <Text className="text-fintech-text-secondary text-sm font-semibold">Expenses</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Modern Card Grid */}
        <View className="px-6 space-y-6">
          {/* Safety Overview Card */}
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-fintech-text-primary text-xl font-bold">Safety Overview</Text>
              <TouchableOpacity>
                <Text className="text-fintech-teal font-bold text-base">View All</Text>
              </TouchableOpacity>
            </View>
            <SafetyAlerts />
          </View>

          {/* Weather & Location Card */}
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
            <Text className="text-fintech-text-primary text-xl font-bold mb-6">Weather & Environment</Text>
            <WeatherAirQuality />
          </View>

          {/* Location Services Card */}
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
            <Text className="text-fintech-text-primary text-xl font-bold mb-6">Location Services</Text>
            <LocationMap currentLocation={currentLocation} />
          </View>

          {/* Emergency Services Card */}
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border mb-8">
            <Text className="text-fintech-text-primary text-xl font-bold mb-6">Emergency Services</Text>
            <EmergencyServices />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default TouristDashboardScreen;

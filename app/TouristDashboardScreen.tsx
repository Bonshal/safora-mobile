
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { EmergencyServices } from '../components/dashboard/EmergencyServices';
import { LocationMap } from '../components/dashboard/LocationMap';
import { SafetyAlerts } from '../components/dashboard/SafetyAlerts';
import { WeatherAirQuality } from '../components/dashboard/WeatherAirQuality';
import { TripPlanScreen } from './TripPlanScreen';

interface TouristDashboardScreenProps {
  navigation?: any; // You can replace 'any' with proper navigation type if available
}

export function TouristDashboardScreen({ navigation }: TouristDashboardScreenProps) {
  const [currentLocation] = useState('Mawsynram, Meghalaya');

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView className="p-4">
        <SafetyAlerts />
        <WeatherAirQuality />
        <LocationMap currentLocation={currentLocation} />
        <EmergencyServices />
      </ScrollView>
    </View>
  );
}

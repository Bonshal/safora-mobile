
import { Cloud, Droplets, Eye, Thermometer, Wind } from 'lucide-react-native';
import React from 'react';
import { Text, View } from 'react-native';

const weatherData = {
    temperature: 24,
    humidity: 68,
    condition: 'Partly cloudy',
    visibility: '10 km',
    airQuality: 'Good',
    AQI: 90
};

export function WeatherAirQuality() {
  return (
    <View className="flex-row gap-4 mb-4">
      <View className="flex-1 p-4 bg-white rounded-2xl">
        <View className="flex-row items-center gap-2 mb-3">
          <Cloud className="h-5 w-5 text-blue-600" />
          <Text className="font-medium">Weather</Text>
        </View>
        <View className="space-y-2">
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-bold">{weatherData.temperature}°C</Text>
            <Thermometer className="h-5 w-5 text-orange-500" />
          </View>
          <Text className="text-sm text-gray-600">{weatherData.condition}</Text>
          <View className="flex-row items-center gap-1">
            <Droplets className="h-3 w-3 text-gray-500" />
            <Text className="text-sm text-gray-500">{weatherData.humidity}% humidity</Text>
          </View>
        </View>
      </View>

      <View className="flex-1 p-4 bg-white rounded-2xl">
        <View className="flex-row items-center gap-2 mb-3">
          <Wind className="h-5 w-5 text-green-600" />
          <Text className="font-medium">Air Quality</Text>
        </View>
        <View className="space-y-2">
            <Text className="bg-green-100 text-green-800 border border-green-200 rounded-full px-2 py-1 self-start">{weatherData.airQuality}</Text>
          <View className="flex-row items-center gap-1">
            <Eye className="h-3 w-3 text-gray-500" />
            <Text className="text-sm text-gray-500">Visibility: {weatherData.visibility}</Text>
          </View>
            <View className="flex-row items-center gap-1">
            <Eye className="h-3 w-3 text-gray-500" />
            <Text className="text-sm text-gray-500">AQI: {weatherData.AQI}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

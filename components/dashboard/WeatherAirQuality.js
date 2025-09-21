
import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { Cloud, Wind, Thermometer, Droplets, Eye } from 'lucide-react-native';

const StyledView = styled(View);
const StyledText = styled(Text);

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
    <StyledView className="flex-row gap-4 mb-4">
      <StyledView className="flex-1 p-4 bg-white rounded-2xl">
        <StyledView className="flex-row items-center gap-2 mb-3">
          <Cloud className="h-5 w-5 text-blue-600" />
          <StyledText className="font-medium">Weather</StyledText>
        </StyledView>
        <StyledView className="space-y-2">
          <StyledView className="flex-row items-center justify-between">
            <StyledText className="text-2xl font-bold">{weatherData.temperature}°C</StyledText>
            <Thermometer className="h-5 w-5 text-orange-500" />
          </StyledView>
          <StyledText className="text-sm text-gray-600">{weatherData.condition}</StyledText>
          <StyledView className="flex-row items-center gap-1">
            <Droplets className="h-3 w-3 text-gray-500" />
            <StyledText className="text-sm text-gray-500">{weatherData.humidity}% humidity</StyledText>
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledView className="flex-1 p-4 bg-white rounded-2xl">
        <StyledView className="flex-row items-center gap-2 mb-3">
          <Wind className="h-5 w-5 text-green-600" />
          <StyledText className="font-medium">Air Quality</StyledText>
        </StyledView>
        <StyledView className="space-y-2">
            <StyledText className="bg-green-100 text-green-800 border border-green-200 rounded-full px-2 py-1 self-start">{weatherData.airQuality}</StyledText>
          <StyledView className="flex-row items-center gap-1">
            <Eye className="h-3 w-3 text-gray-500" />
            <StyledText className="text-sm text-gray-500">Visibility: {weatherData.visibility}</StyledText>
          </StyledView>
            <StyledView className="flex-row items-center gap-1">
            <Eye className="h-3 w-3 text-gray-500" />
            <StyledText className="text-sm text-gray-500">AQI: {weatherData.AQI}</StyledText>
          </StyledView>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}

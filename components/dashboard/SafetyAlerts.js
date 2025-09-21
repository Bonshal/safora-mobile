
import React from 'react';
import { View, Text } from 'react-native';
import { styled } from 'nativewind';
import { AlertTriangle, Cloud, Shield } from 'lucide-react-native';

const StyledView = styled(View);
const StyledText = styled(Text);

const riskAlerts = [
    { type: 'weather', level: 'high', message: 'Heavy rainfall expected in next 6 hours', area: 'Mawsynram' },
    { type: 'crime', level: 'medium', message: 'Safe', area: 'Tourist areas' },
    { type: 'natural', level: 'low', message: 'Earthquake monitoring - stable conditions', area: 'All areas' }
];

const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'bg-red-100 border-red-200';
      case 'medium': return 'bg-yellow-100 border-yellow-200';
      case 'low': return 'bg-green-100 border-green-200';
      default: return 'bg-gray-100 border-gray-200';
    }
};

const getRiskIcon = (type) => {
    switch (type) {
      case 'weather': return <Cloud className="h-4 w-4 text-red-800" />;
      case 'crime': return <Shield className="h-4 w-4 text-yellow-800" />;
      case 'natural': return <AlertTriangle className="h-4 w-4 text-green-800" />;
      default: return <AlertTriangle className="h-4 w-4 text-gray-800" />;
    }
};

export function SafetyAlerts() {
  return (
    <StyledView className="p-4 bg-white rounded-2xl mb-4">
      <StyledView className="flex-row items-center justify-between mb-4">
        <StyledText className="font-semibold text-lg flex-row items-center">
            <AlertTriangle className="h-5 w-5 text-emerald-600 mr-2" />
            Safety Alerts
        </StyledText>
        <StyledText className="text-emerald-600 border border-emerald-600 rounded-full px-2 py-1">3 Active</StyledText>
      </StyledView>

      <StyledView className="space-y-3">
        {riskAlerts.map((alert, index) => (
          <StyledView key={index} className={`border p-3 rounded-lg ${getRiskColor(alert.level)}`}>
            <StyledView className="flex-row items-start justify-between w-full">
                {getRiskIcon(alert.type)}
              <StyledView className="flex-1 ml-3">
                <StyledText className="font-medium mb-1 text-gray-900">{alert.area}</StyledText>
                <StyledText className="text-gray-700 leading-relaxed">{alert.message}</StyledText>
              </StyledView>
              <StyledText className={`text-xs ml-3 rounded-full px-2 py-1 ${getRiskColor(alert.level)}`}>
                {alert.level}
              </StyledText>
            </StyledView>
          </StyledView>
        ))}
      </StyledView>
    </StyledView>
  );
}

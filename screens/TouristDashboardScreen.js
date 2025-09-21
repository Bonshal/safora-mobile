
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { BarChart3, AlertTriangle, Settings, MapPin, Bell, User, Menu } from 'lucide-react-native';
import { SafetyAlerts } from '../components/dashboard/SafetyAlerts';
import { WeatherAirQuality } from '../components/dashboard/WeatherAirQuality';
import { LocationMap } from '../components/dashboard/LocationMap';
import { EmergencyServices } from '../components/dashboard/EmergencyServices';
import { TripPlanScreen } from './TripPlanScreen';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledScrollView = styled(ScrollView);

export function TouristDashboardScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [currentLocation] = useState('Mawsynram, Meghalaya');

  const renderContent = () => {
    if (activeTab === 'tripPlan') {
      return <TripPlanScreen />;
    }
    if (activeTab === 'settings') {
      return (
        <StyledView className="p-4">
            <StyledText className="text-lg font-semibold">Settings</StyledText>
            <StyledText className="text-gray-600 mt-2">Settings panel coming soon...</StyledText>
        </StyledView>
      );
    }
    // Default to overview
    return (
      <StyledScrollView className="p-4">
        <SafetyAlerts />
        <WeatherAirQuality />
        <LocationMap currentLocation={currentLocation} />
        <EmergencyServices />
      </StyledScrollView>
    );
  };

  return (
    <StyledView className="flex-1 bg-gray-50">
      {/* Header */}
      <StyledView className="bg-white shadow-sm border-b">
        <StyledView className="flex-row items-center justify-between p-4">
          <StyledView className="flex-row items-center gap-3">
            <StyledTouchableOpacity>
              <Menu className="h-5 w-5 text-gray-900" />
            </StyledTouchableOpacity>
            <StyledView>
              <StyledText className="font-semibold text-gray-900">Safora</StyledText>
              <StyledView className="flex-row items-center gap-1">
                <MapPin className="h-3 w-3 text-gray-500" />
                <StyledText className="text-sm text-gray-500">{currentLocation}</StyledText>
              </StyledView>
            </StyledView>
          </StyledView>
          <StyledView className="flex-row items-center gap-2">
            <StyledTouchableOpacity>
              <Bell className="h-5 w-5 text-gray-900" />
            </StyledTouchableOpacity>
            <StyledTouchableOpacity onPress={() => navigation.navigate('Welcome')}>
              <User className="h-5 w-5 text-gray-900" />
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>
      </StyledView>

      {/* Navigation Tabs */}
      <StyledView className="bg-white border-b flex-row">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'tripPlan', label: 'Trip plan', icon: AlertTriangle },
          { id: 'settings', label: 'Settings', icon: Settings },
        ].map((tab) => (
          <StyledTouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            className={`flex-1 items-center gap-2 px-4 py-3 border-b-2 ${
              activeTab === tab.id
                ? 'border-emerald-600'
                : 'border-transparent'
            }`}
          >
            <tab.icon className={`h-4 w-4 ${
              activeTab === tab.id ? 'text-emerald-600' : 'text-gray-600'
            }`} />
            <StyledText className={`whitespace-nowrap ${
              activeTab === tab.id ? 'text-emerald-600' : 'text-gray-600'
            }`}>{tab.label}</StyledText>
          </StyledTouchableOpacity>
        ))}
      </StyledView>

      {renderContent()}
    </StyledView>
  );
}

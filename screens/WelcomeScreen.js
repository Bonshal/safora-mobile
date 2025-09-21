
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Shield, Users, AlertTriangle, MapPin } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export function WelcomeScreen({ navigation }) {
  return (
    <StyledView className="flex-1 bg-white">
      {/* Header */}
      <StyledView className="flex-row items-center justify-between p-6">
        <StyledView className="flex-row items-center gap-3">
          <StyledView className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </StyledView>
          <StyledText className="text-xl font-semibold text-gray-900">Safora</StyledText>
        </StyledView>
      </StyledView>

      <StyledView className="px-6 py-8">
        {/* Title */}
        <StyledView className="text-center mb-12">
          <StyledText className="text-3xl font-bold text-gray-900 mb-3 text-center">
            Choose Your Role
          </StyledText>
          <StyledText className="text-lg text-gray-600 text-center">
            Select how you'd like to use Safora
          </StyledText>
        </StyledView>

        {/* User Type Selection */}
        <StyledView className="space-y-4 max-w-md mx-auto">
          {/* Tourist Option */}
          <StyledTouchableOpacity
            className="p-6 border border-gray-200 rounded-2xl bg-white"
            onPress={() => navigation.navigate('TouristLogin')}
          >
            <StyledView className="flex-row items-center gap-4">
              <StyledView className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center">
                <Users className="h-8 w-8 text-teal-600" />
              </StyledView>
              <StyledView className="flex-1">
                <StyledText className="text-xl font-semibold text-gray-900 mb-1">Tourist</StyledText>
                <StyledText className="text-gray-600 text-sm">
                  Get safety alerts and travel guidance
                </StyledText>
              </StyledView>
            </StyledView>
          </StyledTouchableOpacity>

          {/* Admin Option */}
          <StyledTouchableOpacity
            className="p-6 border border-gray-200 rounded-2xl bg-white"
            onPress={() => navigation.navigate('AdminLogin')}
          >
            <StyledView className="flex-row items-center gap-4">
              <StyledView className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Shield className="h-8 w-8 text-blue-600" />
              </StyledView>
              <StyledView className="flex-1">
                <StyledText className="text-xl font-semibold text-gray-900 mb-1">Admin</StyledText>
                <StyledText className="text-gray-600 text-sm">
                  Manage alerts and system operations
                </StyledText>
              </StyledView>
            </StyledView>
          </StyledTouchableOpacity>
        </StyledView>

        {/* Features Preview */}
        <StyledView className="mt-16 text-center">
          <StyledText className="text-lg font-semibold text-gray-900 mb-6 text-center">What you'll get</StyledText>
          <StyledView className="flex-row justify-around max-w-sm mx-auto">
            <StyledView className="items-center">
              <StyledView className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </StyledView>
              <StyledText className="text-sm text-gray-600">Safety Alerts</StyledText>
            </StyledView>
            
            <StyledView className="items-center">
              <StyledView className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <MapPin className="h-6 w-6 text-blue-600" />
              </StyledView>
              <StyledText className="text-sm text-gray-600">Smart Routes</StyledText>
            </StyledView>
            
            <StyledView className="items-center">
              <StyledView className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Shield className="h-6 w-6 text-green-600" />
              </StyledView>
              <StyledText className="text-sm text-gray-600">Emergency Aid</StyledText>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}

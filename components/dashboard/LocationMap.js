
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import { Navigation } from 'lucide-react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);

export function LocationMap({ currentLocation }) {
  return (
    <StyledView className="p-4 bg-white rounded-2xl mb-4">
      <StyledView className="flex-row items-center justify-between mb-4">
        <StyledText className="font-medium flex-row items-center">
          <Navigation className="h-5 w-5 text-emerald-600 mr-2" />
          Your Location
        </StyledText>
        <StyledTouchableOpacity className="border border-gray-300 rounded-full px-3 py-1">
          <StyledText>Navigate</StyledText>
        </StyledTouchableOpacity>
      </StyledView>
      
      <StyledView className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
        <StyledImage 
          source={require('../../../assets/fakemap.png')}
          className="w-full h-full"
          resizeMode="cover"
        />
        <StyledView className="absolute inset-0 bg-black/20" />
        <StyledView className="absolute bottom-4 left-4 right-4">
          <StyledView className="bg-white/90 rounded-lg p-3">
            <StyledView className="flex-row items-center gap-2">
              <StyledView className="w-3 h-3 bg-emerald-600 rounded-full" />
              <StyledView>
                <StyledText className="font-medium text-sm">Current Location</StyledText>
                <StyledText className="text-xs text-gray-600">{currentLocation}</StyledText>
              </StyledView>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}

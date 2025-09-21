
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import { AlertTriangle, MapPin, Phone } from 'lucide-react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const emergencyServices = {
    police: {
      name: 'Sohra Police Station',
      distance: '3 km',
      address: 'Sohra, cheeranpunji',
      phone: '+91-3-3498-0110'
    },
    hospital: {
      name: 'Shillong Civil hospital',
      distance: '5 km',
      address: 'HV9J+3CW, Laban, Lachumiere, Shillong',
      phone: '+91-3-3444-1181'
    }
};

export function EmergencyServices() {
  return (
    <StyledView className="p-4 bg-white rounded-2xl mb-4">
      <StyledText className="font-semibold text-lg flex-row items-center mb-4">
          <AlertTriangle className="h-5 w-5 text-emerald-600 mr-2" />
          Emergency Services
      </StyledText>

      <StyledView className="space-y-4">
        {/* Police Station */}
        <StyledView className="p-4 rounded-lg border border-black">
            <StyledText className="font-semibold mb-2 text-blue-900">Nearest Police Station</StyledText>
            <StyledView className="flex-row items-center justify-between">
                <StyledView className="flex-1">
                  <StyledText className="font-medium text-lg text-blue-900">{emergencyServices.police.name}</StyledText>
                  <StyledText className="text-sm text-gray-700">{emergencyServices.police.address}</StyledText>
                  <StyledView className="flex-row items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3 text-blue-600" />
                    <StyledText className="text-xs text-blue-600 font-medium">{emergencyServices.police.distance} away</StyledText>
                  </StyledView>
                </StyledView>
                <StyledTouchableOpacity className="bg-emerald-600 rounded-full p-3 ml-2">
                    <Phone className="h-5 w-5 text-white" />
                </StyledTouchableOpacity>
            </StyledView>
        </StyledView>

        {/* Hospital */}
        <StyledView className="p-4 rounded-lg border border-red-100">
            <StyledText className="font-semibold mb-2 text-red-900">Nearest Hospital</StyledText>
            <StyledView className="flex-row items-center justify-between">
                <StyledView className="flex-1">
                  <StyledText className="font-medium text-lg text-red-900">{emergencyServices.hospital.name}</StyledText>
                  <StyledText className="text-sm text-gray-700">{emergencyServices.hospital.address}</StyledText>
                  <StyledView className="flex-row items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3 text-red-600" />
                    <StyledText className="text-xs text-red-600 font-medium">{emergencyServices.hospital.distance} away</StyledText>
                  </StyledView>
                </StyledView>
                <StyledTouchableOpacity className="bg-emerald-600 rounded-full p-3 ml-2">
                    <Phone className="h-5 w-5 text-white" />
                </StyledTouchableOpacity>
            </StyledView>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}


import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { MapPin } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);

export function ItineraryForm({ formData, setFormData }) {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <StyledView className="p-6 bg-white rounded-2xl">
      <StyledText className="text-xl font-semibold mb-6 flex items-center gap-2">
        <MapPin className="h-5 w-5 text-emerald-600" />
        Trip Itinerary
      </StyledText>

      <StyledView className="space-y-4">
        <StyledView>
          <StyledText className="block text-sm font-medium mb-2">Destinations to Visit *</StyledText>
          <StyledTextInput
            value={formData.destinations}
            onChangeText={(value) => handleInputChange('destinations', value)}
            placeholder="List the places you plan to visit"
            multiline
            numberOfLines={3}
            className="w-full bg-white border border-gray-200 rounded-xl h-24 px-4 py-2"
          />
        </StyledView>

        {/* ... other fields ... */}
      </StyledView>
    </StyledView>
  );
}


import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { Phone } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);

export function EmergencyContactsForm({ formData, setFormData }) {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <StyledView className="p-6 bg-white rounded-2xl">
      <StyledText className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Phone className="h-5 w-5 text-emerald-600" />
        Emergency Contacts
      </StyledText>

      <StyledView className="space-y-4">
        <StyledView>
          <StyledText className="block text-sm font-medium mb-2">Contact Name *</StyledText>
          <StyledTextInput
            value={formData.emergencyName}
            onChangeText={(value) => handleInputChange('emergencyName', value)}
            placeholder="Enter emergency contact name"
            className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
          />
        </StyledView>

        {/* ... other fields ... */}
      </StyledView>
    </StyledView>
  );
}

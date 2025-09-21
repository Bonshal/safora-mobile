
import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { User } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);

export function BasicDetailsForm({ formData, setFormData }) {
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <StyledView className="p-6 bg-white rounded-2xl">
      <StyledText className="text-xl font-semibold mb-6 flex items-center gap-2">
        <User className="h-5 w-5 text-emerald-600" />
        Basic Details
      </StyledText>
      
      <StyledView className="space-y-4">
        <StyledView className="flex-row gap-4">
          <StyledView className="flex-1">
            <StyledText className="block text-sm font-medium mb-2">First Name *</StyledText>
            <StyledTextInput
              value={formData.firstName}
              onChangeText={(value) => handleInputChange('firstName', value)}
              placeholder="Enter first name"
              className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
            />
          </StyledView>
          <StyledView className="flex-1">
            <StyledText className="block text-sm font-medium mb-2">Last Name *</StyledText>
            <StyledTextInput
              value={formData.lastName}
              onChangeText={(value) => handleInputChange('lastName', value)}
              placeholder="Enter last name"
              className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
            />
          </StyledView>
        </StyledView>

        <StyledView>
          <StyledText className="block text-sm font-medium mb-2">Email Address *</StyledText>
          <StyledTextInput
            keyboardType="email-address"
            autoCapitalize="none"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            placeholder="Enter email address"
            className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
          />
        </StyledView>

        {/* ... other fields ... */}
      </StyledView>
    </StyledView>
  );
}

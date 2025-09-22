
import { User } from 'lucide-react-native';
import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { FormComponentProps, FormData } from './types';

export function BasicDetailsForm({ formData, setFormData }: FormComponentProps) {
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View className="p-6 bg-white rounded-2xl">
      <Text className="text-xl font-semibold mb-6 flex items-center gap-2">
        <User className="h-5 w-5 text-emerald-600" />
        Basic Details
      </Text>
      
      <View className="space-y-4">
        <View className="flex-row gap-4">
          <View className="flex-1">
            <Text className="block text-sm font-medium mb-2">First Name *</Text>
            <TextInput
              value={formData.firstName}
              onChangeText={(value) => handleInputChange('firstName', value)}
              placeholder="Enter first name"
              className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
            />
          </View>
          <View className="flex-1">
            <Text className="block text-sm font-medium mb-2">Last Name *</Text>
            <TextInput
              value={formData.lastName}
              onChangeText={(value) => handleInputChange('lastName', value)}
              placeholder="Enter last name"
              className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
            />
          </View>
        </View>

        <View>
          <Text className="block text-sm font-medium mb-2">Email Address *</Text>
          <TextInput
            keyboardType="email-address"
            autoCapitalize="none"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            placeholder="Enter email address"
            className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
          />
        </View>

        {/* ... other fields ... */}
      </View>
    </View>
  );
}

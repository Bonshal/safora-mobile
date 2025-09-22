
import { Phone } from 'lucide-react-native';
import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { FormComponentProps, FormData } from './types';

export function EmergencyContactsForm({ formData, setFormData }: FormComponentProps) {
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View className="p-6 bg-white rounded-2xl">
      <Text className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Phone className="h-5 w-5 text-emerald-600" />
        Emergency Contacts
      </Text>

      <View className="space-y-4">
        <View>
          <Text className="block text-sm font-medium mb-2">Contact Name *</Text>
          <TextInput
            value={formData.emergencyName}
            onChangeText={(value) => handleInputChange('emergencyName', value)}
            placeholder="Enter emergency contact name"
            className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
          />
        </View>

        {/* ... other fields ... */}
      </View>
    </View>
  );
}

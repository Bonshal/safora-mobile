
import { Camera, CheckCircle, FileText, Upload } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { FormComponentProps } from './types';

export function KYCForm({ formData, setFormData }: FormComponentProps) {
  // For now, we'll just mock the file upload
  const [uploadStatus, setUploadStatus] = React.useState({
    document: false,
    selfie: false
  });

  const handleFileUpload = (type: string) => {
    setUploadStatus(prev => ({ ...prev, [type]: true }));
  };

  return (
    <View className="p-6 bg-white rounded-2xl">
      <Text className="text-xl font-semibold mb-6 flex items-center gap-2">
        <FileText className="h-5 w-5 text-emerald-600" />
        KYC Verification
      </Text>

      <View className="space-y-6">
        {/* ... document type and number fields ... */}

        <View className="flex-row gap-4">
          <View className="flex-1">
            <Text className="block text-sm font-medium mb-2">Upload Document *</Text>
            <TouchableOpacity 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 items-center justify-center h-32"
              onPress={() => handleFileUpload('document')}
            >
              {uploadStatus.document ? (
                <View className="items-center text-emerald-600">
                  <CheckCircle className="h-8 w-8 text-emerald-600 mb-2" />
                  <Text className="text-sm">Document uploaded</Text>
                </View>
              ) : (
                <View className="items-center text-gray-500">
                  <Upload className="h-8 w-8 text-gray-500 mb-2" />
                  <Text className="text-sm">Click to upload</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View className="flex-1">
            <Text className="block text-sm font-medium mb-2">Upload Selfie *</Text>
            <TouchableOpacity 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 items-center justify-center h-32"
              onPress={() => handleFileUpload('selfie')}
            >
              {uploadStatus.selfie ? (
                <View className="items-center text-emerald-600">
                  <CheckCircle className="h-8 w-8 text-emerald-600 mb-2" />
                  <Text className="text-sm">Selfie uploaded</Text>
                </View>
              ) : (
                <View className="items-center text-gray-500">
                  <Camera className="h-8 w-8 text-gray-500 mb-2" />
                  <Text className="text-sm">Click to upload</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

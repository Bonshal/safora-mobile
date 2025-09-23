import { Camera, CheckCircle, FileText, Upload } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { FormComponentProps } from './types';

export function KYCForm({ formData, setFormData }: FormComponentProps) {
  const [uploadStatus, setUploadStatus] = React.useState({
    document: false,
    selfie: false
  });

  const handleFileUpload = (type: string) => {
    setUploadStatus(prev => ({ ...prev, [type]: true }));
  };

  return (
    <View className="bg-white rounded-2xl shadow-sm border border-gray-100 mx-2 p-4">
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-teal-50 rounded-xl items-center justify-center mr-3">
          <FileText className="h-5 w-5 text-teal-600" />
        </View>
        <Text className="text-xl font-bold text-gray-900">KYC Verification</Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-900 mb-2">Document Type *</Text>
          <View className="flex-row gap-2">
            <TouchableOpacity className="flex-1 bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 justify-center">
              <Text className="text-sm text-gray-700">Passport</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 justify-center">
              <Text className="text-sm text-gray-700">Driver's License</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row gap-4">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Upload Document *</Text>
            <TouchableOpacity 
              className="border-2 border-dashed border-gray-300 rounded-xl p-4 items-center justify-center h-24"
              onPress={() => handleFileUpload('document')}
            >
              {uploadStatus.document ? (
                <View className="items-center text-teal-600">
                  <CheckCircle className="h-6 w-6 text-teal-600 mb-1" />
                  <Text className="text-xs">Document uploaded</Text>
                </View>
              ) : (
                <View className="items-center text-gray-500">
                  <Upload className="h-6 w-6 text-gray-500 mb-1" />
                  <Text className="text-xs">Click to upload</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Upload Selfie *</Text>
            <TouchableOpacity 
              className="border-2 border-dashed border-gray-300 rounded-xl p-4 items-center justify-center h-24"
              onPress={() => handleFileUpload('selfie')}
            >
              {uploadStatus.selfie ? (
                <View className="items-center text-teal-600">
                  <CheckCircle className="h-6 w-6 text-teal-600 mb-1" />
                  <Text className="text-xs">Selfie uploaded</Text>
                </View>
              ) : (
                <View className="items-center text-gray-500">
                  <Camera className="h-6 w-6 text-gray-500 mb-1" />
                  <Text className="text-xs">Take photo</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

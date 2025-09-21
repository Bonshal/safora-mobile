
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FileText, Upload, Camera, CheckCircle } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export function KYCForm({ formData, setFormData }) {
  // For now, we'll just mock the file upload
  const [uploadStatus, setUploadStatus] = React.useState({
    document: false,
    selfie: false
  });

  const handleFileUpload = (type) => {
    setUploadStatus(prev => ({ ...prev, [type]: true }));
  };

  return (
    <StyledView className="p-6 bg-white rounded-2xl">
      <StyledText className="text-xl font-semibold mb-6 flex items-center gap-2">
        <FileText className="h-5 w-5 text-emerald-600" />
        KYC Verification
      </StyledText>

      <StyledView className="space-y-6">
        {/* ... document type and number fields ... */}

        <StyledView className="flex-row gap-4">
          <StyledView className="flex-1">
            <StyledText className="block text-sm font-medium mb-2">Upload Document *</StyledText>
            <StyledTouchableOpacity 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 items-center justify-center h-32"
              onPress={() => handleFileUpload('document')}
            >
              {uploadStatus.document ? (
                <StyledView className="items-center text-emerald-600">
                  <CheckCircle className="h-8 w-8 text-emerald-600 mb-2" />
                  <StyledText className="text-sm">Document uploaded</StyledText>
                </StyledView>
              ) : (
                <StyledView className="items-center text-gray-500">
                  <Upload className="h-8 w-8 text-gray-500 mb-2" />
                  <StyledText className="text-sm">Click to upload</StyledText>
                </StyledView>
              )}
            </StyledTouchableOpacity>
          </StyledView>

          <StyledView className="flex-1">
            <StyledText className="block text-sm font-medium mb-2">Upload Selfie *</StyledText>
            <StyledTouchableOpacity 
              className="border-2 border-dashed border-gray-300 rounded-lg p-6 items-center justify-center h-32"
              onPress={() => handleFileUpload('selfie')}
            >
              {uploadStatus.selfie ? (
                <StyledView className="items-center text-emerald-600">
                  <CheckCircle className="h-8 w-8 text-emerald-600 mb-2" />
                  <StyledText className="text-sm">Selfie uploaded</StyledText>
                </StyledView>
              ) : (
                <StyledView className="items-center text-gray-500">
                  <Camera className="h-8 w-8 text-gray-500 mb-2" />
                  <StyledText className="text-sm">Click to upload</StyledText>
                </StyledView>
              )}
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}

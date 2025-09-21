
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { CheckCircle2, ChevronDown, ChevronUp, MapPin, Clock } from 'lucide-react-native';
import { SafetyScore } from '../components/dashboard/SafetyScore';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledScrollView = styled(ScrollView);

const mockTripData = [
    { id: '1', name: 'Jaipur, Rajasthan', description: 'Explored the Ajmer Fort and city palace', estimatedTime: '3 days', type: 'visited', safetyScore: 85 },
    { id: '2', name: 'Jaipur, Rajasthan', description: 'Visited the Hawah Mahal ', estimatedTime: '2 days', type: 'visited', safetyScore: 78 },
    { id: '3', name: 'Jaipur, Rajasthan', description: 'Currently exploring Jantar Mantar, Nahagrah Fort', estimatedTime: '4 days', type: 'current', safetyScore: 82 },
    { id: '4', name: 'Jodhpur, Rajasthan', description: 'Mehrangarh Fort', estimatedTime: '1 days', type: 'upcoming', safetyScore: 91 },
    { id: '5', name: 'Jodhpur, Rajasthan', description: 'Historical sites and modern culture', estimatedTime: '2 days', type: 'upcoming', safetyScore: 88 },
    { id: '6', name: 'Agra, Czech Delhi', description: 'Taj Mahal', estimatedTime: '1 days', type: 'upcoming', safetyScore: 60 },
    { id: '7', name: 'Pahalgam, J&K', description: 'hill station', estimatedTime: '2 days', type: 'upcoming', safetyScore: 55 }
];

export function TripPlanScreen() {
  const [isVisitedOpen, setIsVisitedOpen] = useState(false);
  const [expandedDestinationId, setExpandedDestinationId] = useState(null);

  const visitedPlaces = mockTripData.filter(place => place.type === 'visited');
  const currentLocation = mockTripData.find(place => place.type === 'current');
  const upcomingDestinations = mockTripData.filter(place => place.type === 'upcoming');

  const handleDestinationClick = (destination) => {
    setExpandedDestinationId(expandedDestinationId === destination.id ? null : destination.id);
  };

  return (
    <StyledScrollView className="bg-gray-50">
      <StyledView className="p-4 space-y-4">
        {/* Already Visited Section */}
        <StyledView>
          <StyledTouchableOpacity 
            onPress={() => setIsVisitedOpen(!isVisitedOpen)}
            className="w-full flex-row justify-between items-center bg-white p-4 rounded-lg border border-gray-200"
          >
            <StyledView className="flex-row items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <StyledText>Already Visited ({visitedPlaces.length})</StyledText>
            </StyledView>
            {isVisitedOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </StyledTouchableOpacity>
          {isVisitedOpen && (
            <StyledView className="space-y-2 mt-2">
              {visitedPlaces.map((place) => (
                <StyledView key={place.id} className="bg-white border border-gray-200 rounded-lg p-4">
                  <StyledView className="flex-row items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-1" />
                    <StyledView className="flex-1 ml-3">
                      <StyledText className="text-base font-semibold">{place.name}</StyledText>
                      <StyledText className="text-sm text-gray-600 mt-1">{place.description}</StyledText>
                      <StyledText className="text-xs mt-2 bg-gray-100 text-gray-800 rounded-full px-2 py-1 self-start">{place.estimatedTime}</StyledText>
                    </StyledView>
                  </StyledView>
                </StyledView>
              ))}
            </StyledView>
          )}
        </StyledView>

        {/* Current Location */}
        {currentLocation && (
          <StyledView className="border-2 border-emerald-600 bg-emerald-50 rounded-2xl p-6">
            <StyledView className="mb-4">
              <StyledView className="flex-row items-start gap-3">
                <StyledView className="flex-1">
                  <StyledView className="flex-row items-center gap-2">
                    <StyledText className="text-emerald-600 text-xs font-semibold uppercase">Current Location</StyledText>
                    <MapPin className="w-4 h-4 text-red-500" />
                  </StyledView>
                  <StyledText className="mt-1 text-2xl font-bold tracking-tight">{currentLocation.name}</StyledText>
                  <StyledText className="text-gray-600 mt-2 text-sm">{currentLocation.description}</StyledText>
                  <StyledView className="flex-row items-center gap-3 mt-3">
                    <StyledView className="flex-1 h-2 bg-gray-200 rounded-full">
                      <StyledView className="h-full bg-green-500 rounded-full" style={{ width: '50%' }} />
                    </StyledView>
                    <StyledText className="text-xs text-gray-600">{currentLocation.estimatedTime}</StyledText>
                  </StyledView>
                </StyledView>
              </StyledView>
              <StyledView className="items-center mt-6">
                <SafetyScore score={currentLocation.safetyScore} size="large" />
              </StyledView>
            </StyledView>
          </StyledView>
        )}

        {/* Next Destinations */}
        <StyledView>
          <StyledText className="mb-3 text-gray-600">Next Destinations</StyledText>
          <StyledView className="space-y-3">
            {upcomingDestinations.map((destination, index) => {
              const isExpanded = expandedDestinationId === destination.id;
              return (
                <StyledTouchableOpacity 
                  key={destination.id} 
                  onPress={() => handleDestinationClick(destination)}
                  className={`bg-white rounded-lg border transition-all duration-300 ${isExpanded ? 'border-emerald-300' : 'border-gray-200'}`}
                >
                  <StyledView className={`p-4`}>
                    <StyledView className="flex-row items-start justify-between">
                      <StyledView className="flex-row items-start flex-1">
                        <StyledView className={`items-center justify-center w-6 h-6 rounded-full flex-shrink-0 mt-1 ${isExpanded ? 'bg-emerald-600' : 'bg-emerald-100'}`}>
                          <StyledText className={`text-sm ${isExpanded ? 'text-white' : 'text-emerald-600'}`}>{index + 1}</StyledText>
                        </StyledView>
                        <StyledView className="flex-1 ml-3">
                          <StyledView className="flex-row justify-between">
                            <StyledText className="text-base font-semibold">{destination.name}</StyledText>
                            {!isExpanded && <SafetyScore score={destination.safetyScore} size="small" />}
                          </StyledView>
                          <StyledText className="text-sm text-gray-600 mt-1">{destination.description}</StyledText>
                          <StyledText className={`text-xs mt-2 rounded-full px-2 py-1 self-start ${isExpanded ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-800'}`}>{destination.estimatedTime}</StyledText>
                        </StyledView>
                      </StyledView>
                    </StyledView>
                    {isExpanded && (
                      <>
                        <StyledView className="items-center mt-4">
                          <SafetyScore score={destination.safetyScore} size="large" />
                        </StyledView>
                        <StyledView className="flex-row items-center gap-2 text-sm text-emerald-600 mt-4">
                          <Clock className="w-4 h-4" />
                          <StyledText>Planned destination</StyledText>
                        </StyledView>
                      </>
                    )}
                  </StyledView>
                </StyledTouchableOpacity>
              );
            })}
          </StyledView>
        </StyledView>
      </StyledView>
    </StyledScrollView>
  );
}


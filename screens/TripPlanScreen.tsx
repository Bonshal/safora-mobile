
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, CheckCircle2, ChevronDown, ChevronUp, Clock, MapPin } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafetyScore } from '../components/dashboard/SafetyScore';

interface TripDestination {
  id: string;
  name: string;
  description: string;
  estimatedTime: string;
  type: 'visited' | 'current' | 'upcoming';
  safetyScore: number;
}

const mockTripData: TripDestination[] = [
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
  const [expandedDestinationId, setExpandedDestinationId] = useState<string | null>(null);

  const visitedPlaces = mockTripData.filter(place => place.type === 'visited');
  const currentLocation = mockTripData.find(place => place.type === 'current');
  const upcomingDestinations = mockTripData.filter(place => place.type === 'upcoming');

  const handleDestinationClick = (destination: TripDestination) => {
    setExpandedDestinationId(expandedDestinationId === destination.id ? null : destination.id);
  };

  return (
    <View className="flex-1 bg-fintech-bg-light">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header Section with Gradient */}
        <LinearGradient
          colors={['#0f766e', '#14b8a6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="px-6 pt-16 pb-10"
        >
          <View className="flex-row items-center justify-between mb-8">
            <View>
              <Text className="text-white text-2xl font-bold">Trip Plan</Text>
              <View className="flex-row items-center mt-2">
                <MapPin size={16} color="rgba(255,255,255,0.8)" />
                <Text className="text-white/80 text-base ml-2 font-medium">Rajasthan Heritage Tour</Text>
              </View>
            </View>
            <View className="bg-red-500 flex justify-center p-3 rounded-2xl backdrop-blur-sm">
              <Bell size={24} color="white" />
              <Text className="text-white">SOS</Text>
            </View>
          </View>

          {/* Trip Overview Card */}
          <View className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-lg">
            <Text className="text-white/90 text-lg font-semibold mb-3">Trip Progress</Text>
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white text-sm font-medium">{visitedPlaces.length} completed • 1 current • {upcomingDestinations.length} upcoming</Text>
              </View>
              <View className="bg-white/20 px-4 py-2 rounded-2xl">
                <Text className="text-white font-bold text-sm">Day 6 of 12</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View className="px-6 -mt-6 space-y-6 pb-8">
        {/* Already Visited Section */}
        <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
          <TouchableOpacity 
            onPress={() => setIsVisitedOpen(!isVisitedOpen)}
            className="w-full flex-row justify-between items-center"
          >
            <View className="flex-row items-center gap-2">
              <CheckCircle2 size={20} color="#10b981" />
              <Text className="text-fintech-text-primary text-lg font-bold">Already Visited ({visitedPlaces.length})</Text>
            </View>
            {isVisitedOpen ? <ChevronUp size={20} color="#6b7280" /> : <ChevronDown size={20} color="#6b7280" />}
          </TouchableOpacity>
          {isVisitedOpen && (
            <View className="space-y-3 mt-6">
              {visitedPlaces.map((place) => (
                <View key={place.id} className="bg-white rounded-2xl p-4 border border-fintech-border">
                  <View className="flex-row items-start">
                    <CheckCircle2 size={20} color="#10b981" />
                    <View className="flex-1 ml-3">
                      <Text className="text-base font-semibold text-fintech-text-primary">{place.name}</Text>
                      <Text className="text-sm text-fintech-text-secondary mt-1">{place.description}</Text>
                      <View className="flex-row items-center justify-between mt-3">
                        <Text className="text-xs bg-fintech-teal/10 text-fintech-teal rounded-full px-3 py-1 font-medium">{place.estimatedTime}</Text>
                        <SafetyScore score={place.safetyScore} size="small" />
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Current Location */}
        {currentLocation && (
          <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-teal border-2">
            <View className="mb-4">
              <View className="flex-row items-start gap-3">
                <View className="flex-1">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-fintech-teal text-xs font-semibold uppercase">Current Location</Text>
                    <MapPin size={16} color="#ef4444" />
                  </View>
                  <Text className="mt-1 text-2xl font-bold tracking-tight text-fintech-text-primary">{currentLocation.name}</Text>
                  <Text className="text-fintech-text-secondary mt-2 text-sm">{currentLocation.description}</Text>
                  <View className="flex-row items-center gap-3 mt-4">
                    <View className="flex-1 h-2 bg-gray-200 rounded-full">
                      <View className="h-full bg-fintech-teal rounded-full" style={{ width: '50%' }} />
                    </View>
                    <Text className="text-xs text-fintech-text-secondary font-medium">{currentLocation.estimatedTime}</Text>
                  </View>
                </View>
              </View>
              <View className="items-center mt-6">
                <SafetyScore score={currentLocation.safetyScore} size="large" />
              </View>
            </View>
          </View>
        )}

        {/* Next Destinations */}
        <View className="bg-fintech-bg-card rounded-3xl p-8 shadow-sm border border-fintech-border">
          <Text className="text-fintech-text-primary text-lg font-bold mb-6">Next Destinations</Text>
          <View className="space-y-4">
            {upcomingDestinations.map((destination, index) => {
              const isExpanded = expandedDestinationId === destination.id;
              return (
                <TouchableOpacity 
                  key={destination.id} 
                  onPress={() => handleDestinationClick(destination)}
                  className={`bg-white rounded-2xl border transition-all duration-300 ${isExpanded ? 'border-fintech-teal' : 'border-fintech-border'}`}
                >
                  <View className="p-6">
                    <View className="flex-row items-start justify-between">
                      <View className="flex-row items-start flex-1">
                        <View className={`items-center justify-center w-8 h-8 rounded-full flex-shrink-0 mt-1 ${isExpanded ? 'bg-fintech-teal' : 'bg-fintech-teal/10'}`}>
                          <Text className={`text-sm font-bold ${isExpanded ? 'text-white' : 'text-fintech-teal'}`}>{index + 1}</Text>
                        </View>
                        <View className="flex-1 ml-4">
                          <View className="flex-row justify-between items-start">
                            <Text className="text-base font-semibold text-fintech-text-primary">{destination.name}</Text>
                            {!isExpanded && <SafetyScore score={destination.safetyScore} size="small" />}
                          </View>
                          <Text className="text-sm text-fintech-text-secondary mt-1">{destination.description}</Text>
                          <Text className={`text-xs mt-3 rounded-full px-3 py-1 self-start font-medium ${isExpanded ? 'bg-fintech-teal text-white' : 'bg-fintech-teal/10 text-fintech-teal'}`}>{destination.estimatedTime}</Text>
                        </View>
                      </View>
                    </View>
                    {isExpanded && (
                      <>
                        <View className="items-center mt-6">
                          <SafetyScore score={destination.safetyScore} size="large" />
                        </View>
                        <View className="flex-row items-center gap-2 text-sm mt-6 bg-fintech-teal/10 p-3 rounded-2xl">
                          <Clock size={16} color="#0f766e" />
                          <Text className="text-fintech-teal font-medium">Planned destination</Text>
                        </View>
                      </>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default TripPlanScreen;


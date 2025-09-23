
import { CheckCircle2, ChevronDown, ChevronUp, Clock, MapPin } from 'lucide-react-native';
import { useState } from 'react';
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
    <ScrollView className="bg-gray-50">
      <View className="p-4 space-y-4">
        {/* Already Visited Section */}
        <View>
          <TouchableOpacity 
            onPress={() => setIsVisitedOpen(!isVisitedOpen)}
            className="w-full flex-row justify-between items-center bg-white p-4 rounded-lg border border-gray-200"
          >
            <View className="flex-row items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <Text>Already Visited ({visitedPlaces.length})</Text>
            </View>
            {isVisitedOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </TouchableOpacity>
          {isVisitedOpen && (
            <View className="space-y-2 mt-2">
              {visitedPlaces.map((place) => (
                <View key={place.id} className="bg-white border border-gray-200 rounded-lg p-4">
                  <View className="flex-row items-start">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-1" />
                    <View className="flex-1 ml-3">
                      <Text className="text-base font-semibold">{place.name}</Text>
                      <Text className="text-sm text-gray-600 mt-1">{place.description}</Text>
                      <Text className="text-xs mt-2 bg-gray-100 text-gray-800 rounded-full px-2 py-1 self-start">{place.estimatedTime}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Current Location */}
        {currentLocation && (
          <View className="border-2 border-emerald-600 bg-emerald-50 rounded-2xl p-6">
            <View className="mb-4">
              <View className="flex-row items-start gap-3">
                <View className="flex-1">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-emerald-600 text-xs font-semibold uppercase">Current Location</Text>
                    <MapPin className="w-4 h-4 text-red-500" />
                  </View>
                  <Text className="mt-1 text-2xl font-bold tracking-tight">{currentLocation.name}</Text>
                  <Text className="text-gray-600 mt-2 text-sm">{currentLocation.description}</Text>
                  <View className="flex-row items-center gap-3 mt-3">
                    <View className="flex-1 h-2 bg-gray-200 rounded-full">
                      <View className="h-full bg-green-500 rounded-full" style={{ width: '50%' }} />
                    </View>
                    <Text className="text-xs text-gray-600">{currentLocation.estimatedTime}</Text>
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
        <View>
          <Text className="mb-3 text-gray-600">Next Destinations</Text>
          <View className="space-y-3">
            {upcomingDestinations.map((destination, index) => {
              const isExpanded = expandedDestinationId === destination.id;
              return (
                <TouchableOpacity 
                  key={destination.id} 
                  onPress={() => handleDestinationClick(destination)}
                  className={`bg-white rounded-lg border transition-all duration-300 ${isExpanded ? 'border-emerald-300' : 'border-gray-200'}`}
                >
                  <View className={`p-4`}>
                    <View className="flex-row items-start justify-between">
                      <View className="flex-row items-start flex-1">
                        <View className={`items-center justify-center w-6 h-6 rounded-full flex-shrink-0 mt-1 ${isExpanded ? 'bg-emerald-600' : 'bg-emerald-100'}`}>
                          <Text className={`text-sm ${isExpanded ? 'text-white' : 'text-emerald-600'}`}>{index + 1}</Text>
                        </View>
                        <View className="flex-1 ml-3">
                          <View className="flex-row justify-between">
                            <Text className="text-base font-semibold">{destination.name}</Text>
                            {!isExpanded && <SafetyScore score={destination.safetyScore} size="small" />}
                          </View>
                          <Text className="text-sm text-gray-600 mt-1">{destination.description}</Text>
                          <Text className={`text-xs mt-2 rounded-full px-2 py-1 self-start ${isExpanded ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-800'}`}>{destination.estimatedTime}</Text>
                        </View>
                      </View>
                    </View>
                    {isExpanded && (
                      <>
                        <View className="items-center mt-4">
                          <SafetyScore score={destination.safetyScore} size="large" />
                        </View>
                        <View className="flex-row items-center gap-2 text-sm text-emerald-600 mt-4">
                          <Clock className="w-4 h-4" />
                          <Text>Planned destination</Text>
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
  );
}

export default TripPlanScreen;


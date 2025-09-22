import { ChevronDown, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';

// Mock travel destinations data (keeping for future use)
const travelDestinations = [
  {
    id: 1,
    name: 'New York',
    state: 'NY',
    price: 89,
    duration: '3h 20m',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop',
    description: 'Big Apple'
  },
  {
    id: 2,
    name: 'Los Angeles',
    state: 'CA', 
    price: 125,
    duration: '5h 45m',
    image: 'https://images.unsplash.com/photo-1544413164-24ce2c5b0c93?w=400&h=300&fit=crop',
    description: 'City of Angels'
  },
  {
    id: 3,
    name: 'Chicago',
    state: 'IL',
    price: 67,
    duration: '2h 15m', 
    image: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=400&h=300&fit=crop',
    description: 'Windy City'
  },
  {
    id: 4,
    name: 'Miami',
    state: 'FL',
    price: 95,
    duration: '4h 10m',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', 
    description: 'Magic City'
  }
];

export default function RidesScreen() {
  const [showVisitedPlaces, setShowVisitedPlaces] = useState(false);
  
  // Get screen dimensions
  const { height: screenHeight } = Dimensions.get('window');
  
  // Bottom sheet animation values
  const bottomSheetHeight = useSharedValue(screenHeight * 0.5); // Start at 50% of screen
  const minHeight = screenHeight * 0.3; // Minimum 30% of screen
  const maxHeight = screenHeight * 0.65; // Maximum 65% of screen - leaves more map visible
  
  // Pan gesture for dragging
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      const newHeight = bottomSheetHeight.value - event.translationY;
      if (newHeight >= minHeight && newHeight <= maxHeight) {
        bottomSheetHeight.value = newHeight;
      }
    })
    .onEnd((event) => {
      const velocity = -event.velocityY;
      const currentHeight = bottomSheetHeight.value;
      
      // Snap to predefined positions based on velocity and current position
      if (velocity > 500) {
        // Fast upward swipe - expand
        bottomSheetHeight.value = withSpring(maxHeight);
      } else if (velocity < -500) {
        // Fast downward swipe - collapse
        bottomSheetHeight.value = withSpring(minHeight);
      } else if (currentHeight > screenHeight * 0.45) {
        // More than 45% expanded - snap to max (moderate expansion)
        bottomSheetHeight.value = withSpring(maxHeight);
      } else {
        // Less than 45% - snap to min
        bottomSheetHeight.value = withSpring(minHeight);
      }
    });

  // Animated style for bottom sheet
  const bottomSheetStyle = useAnimatedStyle(() => ({
    height: bottomSheetHeight.value,
  }));

  // Default map region (centered on US)
  const defaultRegion = {
    latitude: 39.8283,
    longitude: -98.5795,
    latitudeDelta: 20,
    longitudeDelta: 20,
  };

  // Sample markers for major cities
  const cityMarkers = [
    { id: 1, latitude: 40.7128, longitude: -74.0060, title: 'New York' },
    { id: 2, latitude: 34.0522, longitude: -118.2437, title: 'Los Angeles' },
    { id: 3, latitude: 41.8781, longitude: -87.6298, title: 'Chicago' },
    { id: 4, latitude: 25.7617, longitude: -80.1918, title: 'Miami' },
  ];

  return (
    <View className="flex-1 bg-white">
      {/* Map Section - Top Half */}
      <View className="flex-1 bg-gray-100 relative">
        {/* Cross-platform MapView */}
        <MapView
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          style={{ flex: 1 }}
          initialRegion={defaultRegion}
          showsUserLocation={true}
          showsMyLocationButton={false}
          showsCompass={false}
          mapType="standard"
        >
          {cityMarkers.map((marker) => (
            <Marker
              key={marker.id}
              coordinate={{
                latitude: marker.latitude,
                longitude: marker.longitude,
              }}
              title={marker.title}
            />
          ))}
        </MapView>
        
        {/* Close button (top right) */}
        <TouchableOpacity className="absolute top-12 right-4 bg-white w-10 h-10 rounded-full items-center justify-center shadow-md">
          <X size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet - Plan Your Intercity Ride */}
      <Animated.View 
        className="bg-white rounded-t-3xl absolute bottom-0 left-0 right-0"
        style={[bottomSheetStyle]}
      >
        <GestureDetector gesture={panGesture}>
          <View className="px-4 pt-2 pb-4">
            {/* Draggable Handle bar */}
            <View className="w-12 h-1 bg-gray-300 rounded-full self-center mb-4" />
          </View>
        </GestureDetector>
        
        <ScrollView 
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {/* Header */}
          <View className="px-6 mb-8">
            <Text className="text-2xl font-bold text-gray-900 mb-1">Your Route</Text>
            <Text className="text-sm text-gray-500">4 stops • 21km total</Text>
          </View>

          {/* Route Progress */}
          <View className="px-6 relative">
            {/* Continuous Progress Line - Background (Empty/Gray) */}
            <View className="absolute left-8 top-2 w-1 bg-gray-300 rounded-full" style={{ height: 300 }} />
            
            {/* Continuous Progress Line - Filled (Green up to current location) */}
            <View className="absolute left-8 top-2 w-1 bg-green-500 rounded-full" style={{ height: 140 }} />
            
            {/* Visited Places - Collapsible */}
            <TouchableOpacity 
              onPress={() => setShowVisitedPlaces(!showVisitedPlaces)}
              className="flex-row items-center mb-4 bg-gray-50 rounded-xl p-4 relative"
            >
              <View className="items-center mr-4 z-10">
                <View className="w-5 h-5 bg-green-500 rounded-full border-4 border-white shadow-lg" />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-900">Visited places</Text>
                <Text className="text-sm text-gray-600">2 locations • 9km total</Text>
              </View>
              <ChevronDown 
                size={20} 
                color="#6B7280" 
                style={{ transform: [{ rotate: showVisitedPlaces ? '180deg' : '0deg' }] }}
              />
            </TouchableOpacity>

            {/* Expanded Visited Places */}
            {showVisitedPlaces && (
              <View className="mb-4 bg-gray-50 rounded-xl p-4 ml-6">
                <View className="flex-row items-start mb-3">
                  <View className="w-3 h-3 bg-green-500 rounded-full mr-3 mt-2" />
                  <View className="flex-1">
                    <Text className="text-base font-medium text-gray-900">Home</Text>
                    <Text className="text-sm text-gray-600">497 Evergreen Rd, Roseville, CA 95673</Text>
                    <Text className="text-xs text-green-600 font-medium mt-1">Completed • 2km</Text>
                  </View>
                </View>
                <View className="flex-row items-start">
                  <View className="w-3 h-3 bg-green-500 rounded-full mr-3 mt-2" />
                  <View className="flex-1">
                    <Text className="text-base font-medium text-gray-900">Gas Station</Text>
                    <Text className="text-sm text-gray-600">Main St, Roseville, CA 95678</Text>
                    <Text className="text-xs text-green-600 font-medium mt-1">Completed • 7km</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Current Location */}
            <View className="flex-row items-start mb-6 relative">
              <View className="items-center mr-5 mt-1 z-10">
                <View className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg" />
              </View>
              <View className="flex-1 pt-0.5">
                <Text className="text-lg font-semibold text-blue-600 mb-1">📍 Current Location</Text>
                <Text className="text-base font-semibold text-gray-900 mb-1">Morning Cafe</Text>
                <Text className="text-sm text-gray-600 leading-5">To St. Palmspring Way Roseville, CA 95847</Text>
              </View>
            </View>

            {/* Next Destinations */}
            <View className="mb-4">
              <Text className="text-lg font-semibold text-gray-900 mb-4 ml-10">Next destinations</Text>
              
              {/* 500cc foodies club */}
              <View className="flex-row items-start mb-6 relative">
                <View className="items-center mr-5 mt-1 z-10">
                  <View className="w-5 h-5 bg-gray-400 rounded-full border-4 border-white shadow-sm" />
                </View>
                <View className="flex-1 pt-0.5">
                  <Text className="text-lg font-semibold text-gray-900 mb-1">500cc foodies club</Text>
                  <Text className="text-sm text-gray-600 leading-5">Anandaya Colony, CA 95673</Text>
                  <Text className="text-xs text-gray-500 font-medium mt-2">12km remaining</Text>
                </View>
              </View>

              {/* Work - Final destination */}
              <View className="flex-row items-start mb-8 relative">
                <View className="items-center mr-5 mt-1 z-10">
                  <View className="w-5 h-5 bg-orange-500 rounded-full border-4 border-white shadow-lg" />
                </View>
                <View className="flex-1 pt-0.5">
                  <Text className="text-lg font-semibold text-gray-900 mb-1">Work</Text>
                  <Text className="text-sm text-gray-600 leading-5">497 Evergreen Rd, Roseville, CA 95673</Text>
                  <Text className="text-xs text-orange-600 font-medium mt-2">Final destination</Text>
                </View>
              </View>
            </View>

            {/* Add Route Button */}
            <TouchableOpacity className="bg-blue-500 rounded-xl py-4 px-6 mb-6 shadow-lg">
              <Text className="text-white text-center font-semibold text-base">Add Route</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom spacing */}
          <View className="h-20" />
        </ScrollView>
      </Animated.View>
    </View>
  );
}
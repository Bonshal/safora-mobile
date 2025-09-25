import { ChevronDown, Locate, X, Plus, Minus } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
    Alert,
    Dimensions,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import MapView, { Circle, Marker, PROVIDER_GOOGLE } from 'react-native-maps';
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
  const mapRef = useRef<MapView>(null);
  
  // Draggable user location state
  const [userLocation, setUserLocation] = useState({
    latitude: 25.5788, // Shillong
    longitude: 91.8933,
  });
  
  // Zoom state for map
  const [currentZoom, setCurrentZoom] = useState({
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  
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

  // Default map region (centered on Shillong - user's location)
  const defaultRegion = {
    latitude: 25.5788, // Shillong coordinates (user's location)
    longitude: 91.8933,
    latitudeDelta: 0.05, // Zoomed in more for local area
    longitudeDelta: 0.05,
  };

  // Danger zones (red circles indicating unsafe areas)
  const dangerZones = [
    {
      id: 1,
      latitude: 25.5650,
      longitude: 91.8800,
      radius: 500, // 500 meters
      title: 'Landslide Risk Area',
      description: 'Recent heavy rainfall has increased landslide risk'
    },
    {
      id: 2,
      latitude: 25.5950,
      longitude: 91.9100,
      radius: 300, // 300 meters
      title: 'Flood Zone',
      description: 'Area prone to flooding during monsoon'
    }
  ];

  // Function to check if user location is in danger zone
  const checkDangerZone = (newLocation: {latitude: number, longitude: number}) => {
    for (const zone of dangerZones) {
      const distance = getDistanceFromLatLonInM(
        newLocation.latitude,
        newLocation.longitude,
        zone.latitude,
        zone.longitude
      );
      if (distance <= zone.radius) {
        Alert.alert(
          '⚠️ Safety Warning',
          `You are entering a danger zone: ${zone.title}\n\n${zone.description}`,
          [
            { text: 'Move to Safety', style: 'default' },
            { text: 'I Understand', style: 'cancel' }
          ]
        );
        return true;
      }
    }
    return false;
  };

  // Calculate distance between two coordinates in meters
  const getDistanceFromLatLonInM = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371000; // Radius of the earth in meters
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in meters
    return d;
  };

  const deg2rad = (deg: number) => {
    return deg * (Math.PI / 180);
  };

  // Handle user location drag
  const handleLocationDrag = (coordinate: {latitude: number, longitude: number}) => {
    setUserLocation(coordinate);
    checkDangerZone(coordinate);
  };

  // Focus on user location function - uses actual user location
  const focusOnUserLocation = () => {
    console.log('Location button pressed!'); // Debug log
    if (mapRef.current) {
      // Animate to the user's current location (wherever they've moved the pin)
      mapRef.current.animateToRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: currentZoom.latitudeDelta,
        longitudeDelta: currentZoom.longitudeDelta,
      }, 1000);
    }
  };

  // Zoom In function
  const zoomIn = () => {
    if (mapRef.current) {
      const newLatDelta = Math.max(currentZoom.latitudeDelta * 0.5, 0.001); // Minimum zoom limit
      const newLonDelta = Math.max(currentZoom.longitudeDelta * 0.5, 0.001);
      
      setCurrentZoom({
        latitudeDelta: newLatDelta,
        longitudeDelta: newLonDelta,
      });

      mapRef.current.animateToRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: newLatDelta,
        longitudeDelta: newLonDelta,
      }, 300);
    }
  };

  // Zoom Out function
  const zoomOut = () => {
    if (mapRef.current) {
      const newLatDelta = Math.min(currentZoom.latitudeDelta * 2, 1.0); // Maximum zoom limit
      const newLonDelta = Math.min(currentZoom.longitudeDelta * 2, 1.0);
      
      setCurrentZoom({
        latitudeDelta: newLatDelta,
        longitudeDelta: newLonDelta,
      });

      mapRef.current.animateToRegion({
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: newLatDelta,
        longitudeDelta: newLonDelta,
      }, 300);
    }
  };

  // Sample markers for local destinations around Shillong
  const cityMarkers = [
    { id: 1, latitude: 25.2993, longitude: 91.4458, title: 'Mawsynram' },
    { id: 2, latitude: 25.2639, longitude: 91.5830, title: 'Cherrapunji' },
    { id: 3, latitude: 25.0961, longitude: 91.3668, title: 'Nongstoin' },
    { id: 4, latitude: 25.6751, longitude: 91.7144, title: 'Umiam Lake' },
  ];

  return (
    <View className="flex-1 bg-fintech-bg-light">
      {/* Map Section - Top Half */}
      <View className="flex-1 bg-fintech-bg-light relative">
        {/* Cross-platform MapView */}
        <MapView
          ref={mapRef}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          style={{ flex: 1 }}
          initialRegion={defaultRegion}
          showsUserLocation={false} // Disable default user location
          showsMyLocationButton={false}
          showsCompass={false}
          mapType="standard"
        >
          {/* Danger zones (red circles) */}
          {dangerZones.map((zone) => (
            <Circle
              key={zone.id}
              center={{
                latitude: zone.latitude,
                longitude: zone.longitude,
              }}
              radius={zone.radius}
              fillColor="rgba(255, 0, 0, 0.2)"
              strokeColor="rgba(255, 0, 0, 0.8)"
              strokeWidth={2}
            />
          ))}

          {/* User's location circle (Google Maps style) */}
          <Circle
            center={userLocation}
            radius={25} // Slightly larger circle for better visibility
            fillColor="rgba(66, 133, 244, 0.2)"
            strokeColor="rgba(66, 133, 244, 1)"
            strokeWidth={3}
          />
          
          {/* Accuracy circle (outer ring) */}
          <Circle
            center={userLocation}
            radius={50} // Outer accuracy ring
            fillColor="rgba(66, 133, 244, 0.1)"
            strokeColor="rgba(66, 133, 244, 0.5)"
            strokeWidth={1}
          />
          
          {/* Draggable user location marker (prominent cursor style) */}
          <Marker
            coordinate={userLocation}
            draggable={true}
            onDragEnd={(e) => handleLocationDrag(e.nativeEvent.coordinate)}
            anchor={{ x: 0.5, y: 0.5 }}
            tracksViewChanges={false}
          >
            <View style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: 'rgba(66, 133, 244, 0.2)',
              borderWidth: 3,
              borderColor: '#ffffff',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 5,
            }}>
              {/* Outer ring */}
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: 'rgba(66, 133, 244, 0.3)',
                borderWidth: 2,
                borderColor: '#4285F4',
                justifyContent: 'center',
                alignItems: 'center'
              }}>
                {/* Inner dot */}
                <View style={{
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: '#4285F4',
                  borderWidth: 2,
                  borderColor: '#ffffff'
                }} />
              </View>
            </View>
          </Marker>
          
          {/* Other destination markers */}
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
        
        {/* Zoom Controls - Vertical Stack */}
        <View className="absolute bottom-52 right-4 flex-col space-y-2">
          {/* Zoom In Button */}
          <TouchableOpacity 
            className="w-12 h-12 rounded-full items-center justify-center border-2 border-gray-300"
            onPress={zoomIn}
            style={{
              backgroundColor: '#FFFFFF',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <Plus size={24} color="#374151" />
          </TouchableOpacity>
          
          {/* Zoom Out Button */}
          <TouchableOpacity 
            className="w-12 h-12 rounded-full items-center justify-center border-2 border-gray-300"
            onPress={zoomOut}
            style={{
              backgroundColor: '#FFFFFF',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <Minus size={24} color="#374151" />
          </TouchableOpacity>
        </View>

        {/* My Location Button - Moved to avoid overlap */}
        <TouchableOpacity 
          className="absolute bottom-32 right-4 w-14 h-14 rounded-full items-center justify-center border-2 border-blue-500"
          onPress={focusOnUserLocation}
          style={{
            backgroundColor: '#FFFFFF',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 8,
          }}
        >
          <Locate size={28} color="#4285F4" />
        </TouchableOpacity>
        
        {/* Close button (top right) */}
        <TouchableOpacity className="absolute top-16 right-6 bg-fintech-bg-card w-12 h-12 rounded-2xl items-center justify-center shadow-lg border border-fintech-border">
          <X size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet - Plan Your Intercity Ride */}
      <Animated.View 
        className="bg-fintech-bg-card rounded-t-3xl absolute bottom-0 left-0 right-0 shadow-lg border-t border-fintech-border"
        style={[bottomSheetStyle]}
      >
        <GestureDetector gesture={panGesture}>
          <View className="px-6 pt-4 pb-6">
            {/* Draggable Handle bar */}
            <View className="w-12 h-1.5 bg-fintech-border rounded-full self-center mb-6" />
          </View>
        </GestureDetector>
        
        <ScrollView 
          showsVerticalScrollIndicator={false}
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {/* Header */}
          <View className="px-6 mb-6">
            <Text className="text-3xl font-bold text-fintech-text-primary mb-2">Your Route</Text>
            <Text className="text-base text-fintech-text-secondary font-medium">4 stops • 21km total</Text>
          </View>

          {/* Route Progress */}
          <View className="px-6 relative">
            {/* Continuous Progress Line - Background (Empty/Gray) */}
            <View className="absolute left-9 top-4 w-1 bg-fintech-border rounded-full" style={{ height: 320 }} />
            
            {/* Continuous Progress Line - Filled (Teal up to current location) */}
            <View className="absolute left-9 top-4 w-1 bg-fintech-teal rounded-full" style={{ height: 160 }} />
            
            {/* Visited Places - Collapsible */}
            <TouchableOpacity 
              onPress={() => setShowVisitedPlaces(!showVisitedPlaces)}
              className="flex-row items-center mb-8 bg-fintech-teal/5 rounded-2xl p-5 relative border border-fintech-teal/20"
            >
              <View className="items-center mr-5 z-10">
                <View className="w-6 h-6 bg-fintech-teal rounded-full border-4 border-white shadow-md" />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-fintech-text-primary mb-1">Visited places</Text>
                <Text className="text-sm text-fintech-text-secondary font-medium">2 locations • 9km total</Text>
              </View>
              <ChevronDown 
                size={24} 
                color="#64748b" 
                style={{ transform: [{ rotate: showVisitedPlaces ? '180deg' : '0deg' }] }}
              />
            </TouchableOpacity>

            {/* Expanded Visited Places */}
            {showVisitedPlaces && (
              <View className="mb-8 bg-fintech-teal/5 rounded-2xl p-5 ml-8 border border-fintech-teal/20">
                <View className="flex-row items-start mb-4">
                  <View className="w-4 h-4 bg-fintech-teal rounded-full mr-4 mt-1" />
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-fintech-text-primary mb-1">Home</Text>
                    <Text className="text-sm text-fintech-text-secondary leading-5">497 Evergreen Rd, Roseville, CA 95673</Text>
                    <Text className="text-xs text-fintech-teal font-semibold mt-2 uppercase tracking-wide">Completed • 2km</Text>
                  </View>
                </View>
                <View className="flex-row items-start">
                  <View className="w-4 h-4 bg-fintech-teal rounded-full mr-4 mt-1" />
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-fintech-text-primary mb-1">Gas Station</Text>
                    <Text className="text-sm text-fintech-text-secondary leading-5">Main St, Roseville, CA 95678</Text>
                    <Text className="text-xs text-fintech-teal font-semibold mt-2 uppercase tracking-wide">Completed • 7km</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Current Location */}
            <View className="flex-row items-start mb-8 relative bg-blue-50 rounded-2xl p-5 border border-blue-200">
              <View className="items-center mr-5 mt-1 z-10">
                <View className="w-7 h-7 bg-blue-500 rounded-full border-4 border-white shadow-lg" />
              </View>
              <View className="flex-1 pt-0.5">
                <Text className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wider">📍 Current Location</Text>
                <Text className="text-xl font-bold text-fintech-text-primary mb-2">Morning Cafe</Text>
                <Text className="text-base text-fintech-text-secondary leading-6">To St. Palmspring Way Roseville, CA 95847</Text>
              </View>
            </View>

            {/* Next Destinations */}
            <View className="mb-6">
              <Text className="text-xl font-bold text-fintech-text-primary mb-6 ml-1">Next destinations</Text>
              
              {/* 500cc foodies club */}
              <View className="flex-row items-start mb-6 relative bg-fintech-bg-light rounded-2xl p-5 border border-fintech-border">
                <View className="items-center mr-5 mt-1 z-10">
                  <View className="w-6 h-6 bg-fintech-text-secondary rounded-full border-4 border-white shadow-sm" />
                </View>
                <View className="flex-1 pt-0.5">
                  <Text className="text-lg font-bold text-fintech-text-primary mb-2">500cc foodies club</Text>
                  <Text className="text-base text-fintech-text-secondary leading-6 mb-2">Anandaya Colony, CA 95673</Text>
                  <Text className="text-sm text-fintech-text-secondary font-semibold uppercase tracking-wide">12km remaining</Text>
                </View>
              </View>

              {/* Work - Final destination */}
              <View className="flex-row items-start mb-8 relative bg-orange-50 rounded-2xl p-5 border border-orange-200">
                <View className="items-center mr-5 mt-1 z-10">
                  <View className="w-6 h-6 bg-orange-500 rounded-full border-4 border-white shadow-lg" />
                </View>
                <View className="flex-1 pt-0.5">
                  <Text className="text-lg font-bold text-fintech-text-primary mb-2">Work</Text>
                  <Text className="text-base text-fintech-text-secondary leading-6 mb-2">497 Evergreen Rd, Roseville, CA 95673</Text>
                  <Text className="text-sm text-orange-600 font-bold uppercase tracking-wide">Final destination</Text>
                </View>
              </View>
            </View>

            {/* Add Route Button */}
            <TouchableOpacity className="bg-fintech-teal rounded-2xl py-5 px-6 mb-6 shadow-lg">
              <Text className="text-white text-center font-bold text-lg">Add Route</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom spacing */}
          <View className="h-20" />
        </ScrollView>
      </Animated.View>
    </View>
  );
}
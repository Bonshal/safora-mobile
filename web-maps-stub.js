// Web stub for react-native-maps
// This prevents Metro from trying to bundle native components on web

export default function MapView() {
  return null;
}

export function Marker() {
  return null;
}

export const PROVIDER_GOOGLE = 'google';

// Default export
const ReactNativeMaps = {
  default: MapView,
  MapView,
  Marker,
  PROVIDER_GOOGLE,
};

export { ReactNativeMaps as default };

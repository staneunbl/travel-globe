import { create } from "zustand";

// in your useGlobeStore or types file
export type Marker = {
  name: string;
  lat: number;
  lng: number;
  description?: string;
  region?: string;      // e.g. "East Asia"
  timezone?: string;    // e.g. "UTC+9"
  country?: string;
  population?: string;  // e.g. "13.96M"
  elevation?: string;   // e.g. "40 m"
  tags?: string[];      // e.g. ["Capital", "G7"]
  visitedAt: string;
};

type GlobeState = {
  selectedMarker: Marker | null;
  setSelectedMarker: (marker: Marker) => void;
  clearSelectedMarker: () => void;
};

export const useGlobeStore = create<GlobeState>((set) => ({
  selectedMarker: null,
  setSelectedMarker: (marker) => set({ selectedMarker: marker }),
  clearSelectedMarker: () => set({ selectedMarker: null }),
}));
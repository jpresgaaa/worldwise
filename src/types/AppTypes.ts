import React from "react";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface CityType {
  cityName: string;
  country: string;
  emoji: string;
  date: string;
  notes: string;
  position: Coordinates;
  id: number;
}

export interface CityListProps {
  cities: CityType[];
  isLoading: boolean;
}

export interface CityItemProps {
  city: CityType;
  key: string;
}

export interface MessageProps {
  message: string;
}

export interface CountryListProps {
  cities: CityType[];
  isLoading: boolean;
}

export interface Country {
  emoji: string;
  country: string;
}

export interface CountryItemProps {
  country: Country;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type: string;
}

export interface CitiesContextType {
  cities: CityType[];
  isLoading: boolean;
  currentCity: CityType;
  getCity: (id: number) => Promise<void>;
  createCity: (newCity: CityType) => Promise<void>;
}

export interface PositionType {
  lat: number;
  lng: number;
}

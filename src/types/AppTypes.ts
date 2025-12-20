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
  id: number | string;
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
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type: string;
}

export interface CitiesContextType {
  cities: CityType[];
  isLoading: boolean;
  currentCity: CityType;
  getCity: (id: number) => Promise<void>;
  createCity: (newCity: CityType) => Promise<void>;
  deleteCity: (id: number | string) => Promise<void>;
}

export interface PositionType {
  lat: number;
  lng: number;
}

export interface CitiesState {
  cities: CityType[];
  isLoading: boolean;
  currentCity: CityType;
  error: string | null;
}

export type CitiesAction =
  | { type: "cities/loaded"; payload: CityType[] }
  | { type: "city/created"; payload: CityType }
  | { type: "city/deleted"; payload: number | string }
  | { type: "loading" }
  | { type: "rejected"; payload: string }
  | { type: "city/loaded"; payload: CityType };

export interface AuthContextType {
  user: UserType | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}

export interface UserType {
  name: string;
  email: string;
  password: string;
  avatar: string;
}

export interface UserState {
  user: UserType | null;
  isAuthenticated: boolean;
}
export type UserAction =
  | { type: "login"; payload: UserType }
  | { type: "logout" };

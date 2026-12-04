export type LatLng = [number, number];

export type Status = "pre_flight" | "flying" | "at_stop" | "landed";

export type StopAttr = {
  city: string;
  region: string;
  lat: number;
  lng: number;
  arrival: number;
  departure: number;
  presents_delivered: number;
};

export type ClockAttr = {
  offset_ms: number;
  real_anchor_ms: number;
  virtual_anchor_ms: number;
  speed: number;
};

export type LegState = {
  status: Status;
  lat: number;
  lng: number;
  heading: number;
  presents: number;
};

export const NORTH_POLE: LatLng = [84.6, 168];
export const PRESENTS_TRANSIT = 0.3;
export const PRESENTS_IN_CITY = 0.7;

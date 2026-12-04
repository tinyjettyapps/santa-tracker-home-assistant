import type { StopAttr } from "../../src/core/types";

export const TAKEOFF = 1798106370078;

export const PROVIDENIYA: StopAttr = {
  city: "Provideniya",
  region: "Russia",
  lat: 64.436249,
  lng: -173.233337,
  arrival: TAKEOFF + 540_000,
  departure: TAKEOFF + 600_000,
  presents_delivered: 40581,
};

export const ANADYR: StopAttr = {
  city: "Anadyr",
  region: "Russia",
  lat: 64.736656,
  lng: 177.477371,
  arrival: TAKEOFF + 900_000,
  departure: TAKEOFF + 960_000,
  presents_delivered: 179911,
};

export const TAKEOFF_STOP: StopAttr = {
  city: "Santa's Village",
  region: "North Pole",
  lat: 84.6,
  lng: 168,
  arrival: TAKEOFF,
  departure: TAKEOFF,
  presents_delivered: 0,
};

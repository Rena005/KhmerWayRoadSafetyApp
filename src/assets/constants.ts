import type { Hazard, IconName } from "../types/khmerway"

export const categories: {
  name: string
  icon: IconName
  color: string
}[] = [
  { name: "Flooding", icon: "drop", color: "blue" },
  { name: "Road damage", icon: "road", color: "orange" },
  { name: "Poor lighting", icon: "moon", color: "navy" },
  { name: "Accident", icon: "warning", color: "red" },
  { name: "Unsafe area", icon: "shield", color: "red" },
  { name: "Construction", icon: "construction", color: "orange" },
  { name: "Blocked road", icon: "road", color: "orange" },
  { name: "Other hazard", icon: "warning", color: "navy" },
]

export const initialHazards: Hazard[] = [
  {
    id: "KW-2041",
    title: "Flooded road",
    location: "Street 163, Russian Market",
    category: 0,
    distance: "0.8 km",
    time: "10 min ago",
    severity: "High",
    confirmations: 12,
    status: "Confirmed",
    x: 44,
    y: 70,
  },
  {
    id: "KW-2040",
    title: "Road damage ahead",
    location: "Street 289, Toul Kork",
    category: 1,
    distance: "1.2 km",
    time: "25 min ago",
    severity: "Medium",
    confirmations: 8,
    status: "Confirmed",
    x: 28,
    y: 39,
  },
  {
    id: "KW-2039",
    title: "Poor street lighting",
    location: "Chbar Ampov, National Road 1",
    category: 2,
    distance: "2.4 km",
    time: "1 hour ago",
    severity: "Low",
    confirmations: 5,
    status: "Pending",
    x: 72,
    y: 76,
  },
  {
    id: "KW-2038",
    title: "Road construction",
    location: "Monivong Boulevard",
    category: 5,
    distance: "1.6 km",
    time: "35 min ago",
    severity: "Medium",
    confirmations: 4,
    status: "Pending",
    x: 52,
    y: 35,
  },
]

export const routes = [
  {
    name: "Safest route",
    score: 95,
    time: 25,
    distance: "8.2",
    hazards: 0,
    color: "teal",
    description: "Good road conditions",
    via: "via Norodom Boulevard",
  },
  {
    name: "Balanced route",
    score: 82,
    time: 18,
    distance: "6.5",
    hazards: 2,
    color: "blue",
    description: "Mostly good conditions",
    via: "via Monivong Boulevard",
  },
  {
    name: "Fastest route",
    score: 58,
    time: 14,
    distance: "5.1",
    hazards: 4,
    color: "orange",
    description: "Caution required",
    via: "via Street 163",
  },
]

export const floodPhoto =
  "https://images.unsplash.com/photo-1657069345471-c54f2432b79c?auto=format&fit=crop&w=800&q=80"

export const destinations = [
  "Royal Palace, Phnom Penh",
  "Toul Kork, Phnom Penh",
  "AEON Mall Phnom Penh",
  "Russian Market, Phnom Penh",
  "Phnom Penh International Airport",
]

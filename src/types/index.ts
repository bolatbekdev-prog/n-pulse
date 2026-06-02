export type EquipmentType = "computer" | "playstation";
export type StatusType = "available" | "occupied" | "maintenance";

export interface Equipment {
  id: string;
  type: EquipmentType;
  name: string;
  specs?: string;
  status: StatusType;
  pricePerHourUZS: number;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  location: string;
  coordinates: { lat: number; lng: number };
  phone: string;
  email: string;
  images: string[];
  rating: number;
  totalReviews: number;
  equipment: Equipment[];
  features: string[];
}

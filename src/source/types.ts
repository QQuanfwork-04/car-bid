
export interface HeroCard {
  id: number;
  left:string;
  top: string;
  rot: number;
  bg: string;
  body: string;
  z: number;
}
export interface Strips {
    id: number;
    grow: string;
    bg: string;
    label: string;
    quantity: number;
}
// export interface Cars{
//   id: number;
//   title: string;
//   year: string;
//  get meta(): string;
//   tag: string;
//   price: string;
//   seller: string;
//   city: string;
//   body: string;
//   bg: string;
//   avatar: string;
//   brand: string;
// }
export interface CarLocation {
  city: string;
  state: string;
}

export interface CarListing {
  id: string;
  seller: {
    name: string,
    location: CarLocation,
    id: string
};
  make: string;
  model: string;
  title: string;
  year: number;
  mileageKm: number;
  fuel: string;
  transmission: string;
  bodyType: string;
  price: number;
  tag: string;
  location: CarLocation;
  images: string[];
  description: string;
  status: string;
  buyer: string;
  soldPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CarListingsResponse {
  data: CarListing[];
  pagination: Pagination;
}
export type HeroCards = HeroCard[];
export type StripsList = Strips[];
export type CarsList = CarListing[];
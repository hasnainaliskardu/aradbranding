export enum ChatModel {
  LITE = 'gemini-flash-lite-latest',
  FLASH = 'gemini-2.5-flash',
  PRO = 'PRO_MODEL',
  SEARCH = 'SEARCH_MODEL',
  MAPS = 'MAPS_MODEL',
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  details: {
    title: string;
    text: string;
  }[];
  priceUSD: number;
  specifications: { [key: string]: string };
  size: {
    value: number;
    unit: 'kg' | 'ton' | 'm' | 'sqm' | 'piece';
  };
  origin: string;
  dataSheetUrl?: string;
  shippingWeightKg?: number;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  sources?: { uri: string; title: string }[];
}

export type Currency = 'USD' | 'PKR' | 'SAR' | 'INR';
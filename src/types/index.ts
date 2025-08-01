// src/types/index.ts

export interface SiteContent {
  title: string;
  subtitle: string;
  [key: string]: any;
}

export interface Metadata {
  groupOrder: string[];
  memberOrder: { [key: string]: string[] };
  [key: string]: any;
}

export interface Card {
  id: string;
  displayId: string;
  group: string;
  member: string;
  album: string;
  version: string;
  price: number;
  image: string; // Front image URL
  backImage: string; // Back image URL
  status: 'available' | 'reserved' | 'sold' | 'archived';
  [key: string]: any;
}
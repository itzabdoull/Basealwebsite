// Added React import to resolve the namespace error for React.ReactNode in a .ts file
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface NavigationLink {
  label: string;
  href: string;
}
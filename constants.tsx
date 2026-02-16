
import React from 'react';
import { 
  Wind, 
  Thermometer, 
  Settings, 
  Wrench, 
  PlusCircle, 
  Activity, 
  Trash2, 
  Maximize, 
  PenTool, 
  ShoppingCart,
  Clock,
  MapPin,
  Phone
} from 'lucide-react';
import { Service, Testimonial, NavigationLink } from './types';

export const BUSINESS_INFO = {
  name: "BASSEAL HVAC",
  phone: "0902 085 6177",
  whatsapp: "2349020856177",
  email: "info@bassealhvac.com",
  address: "11 Adeola St, Pedro, Lagos 100233, Lagos",
  rating: 5.0,
  reviewsCount: 265,
  hours: "Closed · Opens 10 am",
  area: "Lagos and nearby areas"
};

export const NAV_LINKS: NavigationLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: Service[] = [
  {
    id: "ac-maint",
    title: "A/C Maintenance",
    description: "Regular cleaning and checkups to keep your unit running efficiently.",
    icon: <Settings className="w-8 h-8 text-blue-600" />
  },
  {
    id: "ac-repair",
    title: "A/C System Repair",
    description: "Expert diagnostics and fast fixes for all AC brands and models.",
    icon: <Wrench className="w-8 h-8 text-blue-600" />
  },
  {
    id: "ac-install",
    title: "AC Installation",
    description: "Professional setup for residential and commercial split or central units.",
    icon: <PlusCircle className="w-8 h-8 text-blue-600" />
  },
  {
    id: "heat-install",
    title: "Heating Installation",
    description: "Safe and reliable heating system setups for those cooler Lagos nights.",
    icon: <Thermometer className="w-8 h-8 text-blue-600" />
  },
  {
    id: "hvac-duct-clean",
    title: "Duct & Vent Cleaning",
    description: "Breathe cleaner air with our thorough internal ductwork sanitization.",
    icon: <Trash2 className="w-8 h-8 text-blue-600" />
  },
  {
    id: "hvac-sales",
    title: "Purchase Systems",
    description: "Looking for a new unit? We sell high-quality air conditioning systems.",
    icon: <ShoppingCart className="w-8 h-8 text-blue-600" />
  }
];

export const ALL_CORE_SERVICES = [
  "A/C system maintenance", "A/C system repair", "AC installation",
  "Heating system installation", "Heating system maintenance", "Heating system repair",
  "HVAC system maintenance", "HVAC system repair", "HVAC duct and vent cleaning",
  "HVAC duct and vent installation", "HVAC duct and vent repair",
  "Ductless heating and A/C services", "Purchase of air conditioning systems"
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Olawale Johnson",
    rating: 5,
    text: "Basseal HVAC saved us during a heatwave! They were professional, punctual, and fixed our AC in no time. Highly recommend.",
    date: "2 weeks ago"
  },
  {
    id: "2",
    name: "Chioma Adeleke",
    rating: 5,
    text: "Best HVAC service in Lagos. They are very transparent with pricing and the technicians actually know what they are doing.",
    date: "1 month ago"
  },
  {
    id: "3",
    name: "Emeka Okafor",
    rating: 5,
    text: "Excellent service. They did a full duct cleaning and my house feels much fresher. Very polite staff.",
    date: "3 months ago"
  }
];

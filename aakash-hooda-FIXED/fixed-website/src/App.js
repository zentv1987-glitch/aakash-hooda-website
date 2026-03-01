import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// DATA
// ============================================================
const AGENT = {
  name: "Aakash Hooda",
  phone: "647-686-3648",
  phoneRaw: "16476863648",
  email: "realtorahooda@gmail.com",
  bio: "Aakash Hooda - Providing Honest and Professional Real Estate Consultation. Working in the Greater Toronto Area, he has the Knowledge and Experience of the Real Estate Market and Investment Opportunities. Any Questions? Contact him Today!",
  license: "R2187654",
  years: 8,
  specializations: ["Residential", "Condos", "First-Time Buyers", "Investment Properties"],
  office: "2345 Yonge Street, Suite 300, Toronto, ON M4P 2E5",
  areas: ["Toronto", "Mississauga", "Brampton", "Oakville", "Burlington", "Markham"],
  social: {
    facebook: "https://facebook.com/aakashhooda",
    instagram: "https://instagram.com/aakashhooda",
    linkedin: "https://linkedin.com/in/aakashhooda",
    twitter: "https://twitter.com/aakashhooda"
  }
};

const PROPERTIES = [
  {
    id: 1,
    title: "Stunning 3-Bed Detached Home in Oakville",
    description: "Welcome to this beautifully renovated 3-bedroom, 2.5-bathroom detached home in the highly sought-after neighbourhood of Old Oakville. This property features an open-concept main floor with hardwood throughout, a gourmet kitchen with quartz countertops and stainless steel appliances, and a finished basement with rec room. Steps to top-rated schools, parks, and GO station.",
    price: 1450000, listingType: "For Sale", propertyType: "Detached",
    bedrooms: 3, bathrooms: 2.5, sqft: 2100, lotSize: "35 × 120 ft", yearBuilt: 2005,
    street: "245 Lakeshore Road East", city: "Oakville", province: "ON", postalCode: "L6J 1H7",
    features: ["Hardwood Floors", "Quartz Counters", "Stainless Appliances", "Finished Basement", "Fenced Backyard", "2-Car Garage", "Central A/C", "High-Eff Furnace", "Updated Windows", "Walk to GO"],
    propertyTax: 6500, mlsNumber: "W8765432", status: "Active", featured: true,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
  },
  {
    id: 2,
    title: "Modern 2-Bed + Den Condo Downtown Toronto",
    description: "Luxurious 2-bedroom plus den condo in the heart of downtown Toronto. Floor-to-ceiling windows with breathtaking city views. Premium finishes include engineered hardwood and quartz countertops. Building amenities: 24hr concierge, gym, party room, rooftop terrace. Includes 1 parking spot and locker.",
    price: 849000, listingType: "For Sale", propertyType: "Condo",
    bedrooms: 2, bathrooms: 2, sqft: 850, lotSize: "N/A", yearBuilt: 2019,
    street: "88 Scott Street, Unit 2405", city: "Toronto", province: "ON", postalCode: "M5E 1T5",
    features: ["Floor-to-Ceiling Windows", "Engineered Hardwood", "Quartz Counters", "Ensuite Laundry", "Underground Parking", "Locker", "24hr Concierge", "Gym", "Rooftop Terrace"],
    condoFees: 650, propertyTax: 3200, mlsNumber: "C8234567", status: "Active", featured: true,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80"
  },
  {
    id: 3,
    title: "Spacious 4-Bed Family Home in Mississauga",
    description: "Exceptional 4-bedroom, 3-bathroom family home on a quiet crescent in Churchill Meadows. Updated kitchen with granite counters, pot lights, and walk-out to deck. Finished basement with separate entrance ideal for in-law suite. Premium lot backing onto park.",
    price: 1295000, listingType: "For Sale", propertyType: "Detached",
    bedrooms: 4, bathrooms: 3, sqft: 2800, lotSize: "50 × 130 ft", yearBuilt: 2010,
    street: "3421 Stoney Creek Drive", city: "Mississauga", province: "ON", postalCode: "L5L 3Y8",
    features: ["Updated Kitchen", "Granite Counters", "Hardwood Main Floor", "Finished Basement", "Separate Entrance", "Deck", "Backs onto Park", "Double Garage"],
    propertyTax: 7200, mlsNumber: "W8876543", status: "Active", featured: true,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80"
  },
  {
    id: 4,
    title: "Elegant Townhouse in Brampton",
    description: "Gorgeous 3-bedroom townhouse in the desirable Springdale neighbourhood of Brampton. Open-concept main floor, renovated kitchen, and a private backyard. Close to schools, transit, and major highways. Low maintenance fees include snow removal.",
    price: 789000, listingType: "For Sale", propertyType: "Townhouse",
    bedrooms: 3, bathrooms: 2.5, sqft: 1600, lotSize: "20 × 80 ft", yearBuilt: 2012,
    street: "55 Chinguacousy Road, Unit 12", city: "Brampton", province: "ON", postalCode: "L6Y 5K9",
    features: ["Renovated Kitchen", "Private Backyard", "Ensuite Laundry", "Visitor Parking", "Snow Removal Included", "Close to Schools"],
    condoFees: 280, propertyTax: 4800, mlsNumber: "W9012345", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80"
  },
  {
    id: 5,
    title: "Luxury 5-Bed Estate in North York",
    description: "Breathtaking custom-built estate on a premium ravine lot in Bridle Path. Over 6,000 sqft of pure luxury with 5 bedrooms, 6 bathrooms, home theatre, wine cellar, and 3-car garage. Chef's kitchen, grand foyer with soaring ceilings, and resort-style backyard.",
    price: 4750000, listingType: "For Sale", propertyType: "Detached",
    bedrooms: 5, bathrooms: 6, sqft: 6200, lotSize: "80 × 200 ft", yearBuilt: 2018,
    street: "14 Bridle Path", city: "Toronto", province: "ON", postalCode: "M3B 1Z9",
    features: ["Ravine Lot", "Chef's Kitchen", "Home Theatre", "Wine Cellar", "3-Car Garage", "Smart Home", "Heated Floors", "Pool & Spa", "Guest Suite"],
    propertyTax: 22000, mlsNumber: "C9123456", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
  },
  {
    id: 6,
    title: "1-Bed Condo for Rent – King West Toronto",
    description: "Stylish 1-bedroom condo in the vibrant King West neighbourhood. High ceilings, exposed concrete, modern finishes. Steps to trendy restaurants, nightlife, TTC, and the Financial District. Utilities included in rent.",
    price: 2400, listingType: "For Rent", propertyType: "Condo",
    bedrooms: 1, bathrooms: 1, sqft: 560, lotSize: "N/A", yearBuilt: 2020,
    street: "629 King Street West, Unit 814", city: "Toronto", province: "ON", postalCode: "M5V 1M5",
    features: ["Exposed Concrete", "High Ceilings", "Ensuite Laundry", "Gym Access", "Concierge", "Steps to TTC"],
    mlsNumber: "C9234567", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
  },
  {
    id: 7,
    title: "Semi-Detached Home in East York – SOLD",
    description: "Charming 3-bedroom semi-detached in the heart of East York. Updated throughout, spacious backyard, legal basement apartment for extra income. Sold over asking in multiple offers.",
    price: 975000, listingType: "Sold", propertyType: "Semi-Detached",
    bedrooms: 3, bathrooms: 2, sqft: 1450, lotSize: "25 × 100 ft", yearBuilt: 1965,
    street: "187 Cosburn Avenue", city: "Toronto", province: "ON", postalCode: "M4J 2P2",
    features: ["Updated Kitchen", "Hardwood Floors", "Legal Basement Apt", "Large Backyard", "Steps to Subway"],
    propertyTax: 5100, mlsNumber: "E8654321", status: "Sold", featured: false,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
  },
  {
    id: 8,
    title: "Modern Condo in Vancouver's Yaletown",
    description: "Sleek and sophisticated 2-bedroom condo in the heart of Yaletown. Panoramic False Creek views, top-of-the-line finishes, floor-to-ceiling windows, and access to the best dining and entertainment in the city. Building includes concierge, pool, and hot tub.",
    price: 1150000, listingType: "For Sale", propertyType: "Condo",
    bedrooms: 2, bathrooms: 2, sqft: 980, lotSize: "N/A", yearBuilt: 2017,
    street: "1288 Marinaside Crescent, Unit 510", city: "Vancouver", province: "BC", postalCode: "V6Z 2V5",
    features: ["False Creek Views", "Floor-to-Ceiling Windows", "Designer Kitchen", "Concierge", "Pool", "Hot Tub", "1 Parking"],
    condoFees: 780, propertyTax: 4100, mlsNumber: "R2876543", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"
  },
  {
    id: 9,
    title: "3-Bed Townhouse for Rent – Markham",
    description: "Bright and spacious 3-bedroom townhouse in Cornell, Markham. Freshly painted, new flooring, attached garage, and a fenced backyard. Close to top-ranked schools, community centres, and Hwy 407. Available immediately.",
    price: 3200, listingType: "For Rent", propertyType: "Townhouse",
    bedrooms: 3, bathrooms: 2.5, sqft: 1800, lotSize: "22 × 90 ft", yearBuilt: 2008,
    street: "7 Calvert Road, Unit 15", city: "Markham", province: "ON", postalCode: "L6B 0X8",
    features: ["Attached Garage", "Fenced Backyard", "New Flooring", "Central A/C", "Close to Schools", "Hwy 407 Access"],
    mlsNumber: "N9345678", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=800&q=80"
  },
  {
    id: 10,
    title: "Investment Detached in Calgary NW",
    description: "Excellent investment opportunity! Fully renovated bungalow in Tuscany, Calgary. Legal suite in basement generating $1,600/month. Upper floor rented at $2,100/month. Total income $3,700/month. Steps to LRT, schools, and shopping.",
    price: 720000, listingType: "For Sale", propertyType: "Detached",
    bedrooms: 4, bathrooms: 3, sqft: 2200, lotSize: "45 × 110 ft", yearBuilt: 1999,
    street: "123 Tuscany Springs Boulevard NW", city: "Calgary", province: "AB", postalCode: "T3L 2K7",
    features: ["Legal Suite", "Renovated", "Rental Income", "Double Garage", "LRT Access", "Pot Lights"],
    propertyTax: 3900, mlsNumber: "A8456789", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80"
  },
  {
    id: 11,
    title: "Chic 1+Den Condo in Ottawa's ByWard Market",
    description: "Sophisticated urban living in the heart of Ottawa. This 1-bedroom plus den condo offers designer finishes, city views, and walkability to Parliament Hill, restaurants, galleries, and the Rideau Centre. Ideal for professionals and investors.",
    price: 489000, listingType: "For Sale", propertyType: "Condo",
    bedrooms: 1, bathrooms: 1, sqft: 650, lotSize: "N/A", yearBuilt: 2021,
    street: "340 Queen Street, Unit 1204", city: "Ottawa", province: "ON", postalCode: "K1R 7Y4",
    features: ["City Views", "Den/Home Office", "Ensuite Laundry", "Rooftop Deck", "Bike Storage", "Pet Friendly"],
    condoFees: 420, propertyTax: 2800, mlsNumber: "X9456789", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"
  },
  {
    id: 12,
    title: "Lakefront Cottage in Muskoka",
    description: "Rare find! Stunning 4-season lakefront cottage on Lake Joseph, Muskoka. 4 bedrooms, 3 bathrooms, 200ft of pristine waterfront, boathouse, and dock. Recently updated with modern finishes while maintaining classic cottage charm. Turnkey – all furnishings included.",
    price: 2850000, listingType: "For Sale", propertyType: "Detached",
    bedrooms: 4, bathrooms: 3, sqft: 2400, lotSize: "200 ft waterfront", yearBuilt: 1985,
    street: "1492 Lake Joseph Road", city: "Port Carling", province: "ON", postalCode: "P0B 1J0",
    features: ["200ft Waterfront", "Boathouse", "Dock", "4-Season", "Furnished", "Fireplace", "Renovated", "Private Lot"],
    propertyTax: 9500, mlsNumber: "D8567890", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1506974210756-8e1b8985d348?w=800&q=80"
  },
  {
    id: 13,
    title: "New Build Semi-Detached in Hamilton",
    description: "Brand new 3-bedroom semi-detached home in Hamilton's desirable Waterdown community. Tarion Warranty, 9ft ceilings on main, hardwood staircase, modern kitchen with island, and unfinished basement ready for your design. Builder incentives available.",
    price: 849000, listingType: "For Sale", propertyType: "Semi-Detached",
    bedrooms: 3, bathrooms: 2.5, sqft: 1750, lotSize: "25 × 90 ft", yearBuilt: 2024,
    street: "67 Dundas Street East", city: "Hamilton", province: "ON", postalCode: "L8B 0R8",
    features: ["Tarion Warranty", "9ft Ceilings", "Hardwood Stairs", "Modern Kitchen", "Kitchen Island", "2-Car Driveway", "New Build"],
    propertyTax: 4200, mlsNumber: "X9567890", status: "Active", featured: false,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
  },
  {
    id: 14,
    title: "Gorgeous 2-Bed Condo in Burlington – SOLD",
    description: "Beautiful 2-bedroom, 2-bathroom condo in the upscale Alton Village of Burlington. 9ft ceilings, quartz kitchen, spa-inspired master ensuite, and private terrace. Building features gym, rooftop terrace, and concierge. Sold in 5 days.",
    price: 695000, listingType: "Sold", propertyType: "Condo",
    bedrooms: 2, bathrooms: 2, sqft: 920, lotSize: "N/A", yearBuilt: 2016,
    street: "3200 Dakota Common, Unit 615", city: "Burlington", province: "ON", postalCode: "L7M 2A4",
    features: ["9ft Ceilings", "Quartz Kitchen", "Spa Ensuite", "Private Terrace", "Concierge", "Gym", "Rooftop"],
    condoFees: 580, propertyTax: 3600, mlsNumber: "W8678901", status: "Sold", featured: false,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&q=80"
  }
];

const TESTIMONIALS = [
  { id: 1, name: "Sarah & Mike Thompson", role: "First-Time Buyers", text: "Aakash made buying our first home an absolute dream. He was patient, knowledgeable, and always had our best interests at heart. We found our perfect home in Oakville well within our budget!", rating: 5, location: "Oakville, ON" },
  { id: 2, name: "Priya Sharma", role: "Investment Buyer", text: "Working with Aakash on my investment condo in downtown Toronto was seamless. His market knowledge is unmatched and he helped me secure the property below asking in a competitive market.", rating: 5, location: "Toronto, ON" },
  { id: 3, name: "David Chen", role: "Seller", text: "Aakash sold our Mississauga home in just 4 days with multiple offers, $80,000 over asking! His marketing strategy and professional photography made all the difference. Highly recommended!", rating: 5, location: "Mississauga, ON" },
  { id: 4, name: "Jennifer & Tom Walsh", role: "Upsizing Family", text: "We trusted Aakash completely with our family's biggest financial decision. He found us the perfect 4-bedroom in Brampton – great schools, great commute. He's our agent for life!", rating: 5, location: "Brampton, ON" }
];

const BLOG_POSTS = [
  { id: 1, title: "Toronto Real Estate Market Update – Q1 2025", excerpt: "The Greater Toronto Area continues to show resilience with detached homes up 8% YoY. Here's what buyers and sellers need to know heading into spring.", date: "March 10, 2025", category: "Market Update", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80" },
  { id: 2, title: "First-Time Buyer's Guide to the GTA", excerpt: "Navigating your first home purchase in the GTA can be overwhelming. From pre-approval to closing, this comprehensive guide covers everything you need to know.", date: "February 22, 2025", category: "Buyers Guide", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80" },
  { id: 3, title: "Is Now a Good Time to Invest in Toronto Condos?", excerpt: "With rental demand at all-time highs and new condo completions slowing, investors are eyeing the Toronto condo market. We break down the numbers.", date: "January 15, 2025", category: "Investment", image: "https://images.unsplash.com/photo-1626178793926-22b28830aa30?w=600&q=80" }
];

// ============================================================
// ICONS
// ============================================================
const Icon = ({ name, size = 20, className = "" }) => {
  const icons = {
    home: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    phone: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.6 4.87 2 2 0 0 1 3.56 2.7h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    mail: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
    mapPin: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
    bed: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>,
    bath: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="10" x2="8" y1="5" y2="7"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/></svg>,
    ruler: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21.3 8.7 8.7 21.3c-1 1-2.5 1-3.4 0l-2.6-2.6c-1-1-1-2.5 0-3.4L15.3 2.7c1-1 2.5-1 3.4 0l2.6 2.6c1 1 1 2.5 0 3.4Z"/><path d="m7.5 10.5 2 2"/><path d="m10.5 7.5 2 2"/><path d="m13.5 4.5 2 2"/><path d="m4.5 13.5 2 2"/></svg>,
    star: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    check: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 6 9 17l-5-5"/></svg>,
    x: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
    menu: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
    search: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    filter: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    chevRight: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>,
    chevLeft: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m15 18-6-6 6-6"/></svg>,
    building: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>,
    award: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
    users: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    trendUp: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
    eye: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
    edit: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
    plus: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
    settings: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
    logout: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>,
    fb: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    instagram: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    linkedin: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
    twitter: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>,
    msgCircle: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>,
    calendar: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
    arrowRight: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
    grid: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>,
    list: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>,
    tag: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>,
    bell: <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>,
  };
  return icons[name] || null;
};

// ============================================================
// UTILITIES
// ============================================================
const fmt = (n, type = "sale") => {
  if (type === "rent") return `$${n.toLocaleString()}/mo`;
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  return `$${n.toLocaleString()}`;
};

const statusColor = (s) => ({
  "Active": "bg-emerald-100 text-emerald-700",
  "Sold": "bg-red-100 text-red-700",
  "For Rent": "bg-blue-100 text-blue-700",
  "Pending": "bg-yellow-100 text-yellow-700",
}[s] || "bg-gray-100 text-gray-700");

// ============================================================
// STYLES
// ============================================================
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600&family=Montserrat:wght@500;600;700&display=swap');
  
  :root {
    --primary: #0A2540;
    --secondary: #FF6B35;
    --accent: #17C3B2;
    --bg: #F8F9FA;
    --text: #2D3748;
    --white: #ffffff;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body { font-family: 'Inter', sans-serif; color: var(--text); background: var(--bg); overflow-x: hidden; }
  
  h1,h2,h3 { font-family: 'Poppins', sans-serif; }
  h4,h5 { font-family: 'Poppins', sans-serif; font-weight: 600; }
  
  .hero-gradient {
    background: linear-gradient(135deg, #0A2540 0%, #0e3460 40%, #1a4a7a 70%, #FF6B35 130%);
  }
  
  .card { background: white; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.3s ease, box-shadow 0.3s ease; overflow: hidden; }
  .card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.14); }
  
  .btn-primary { background: var(--secondary); color: white; border: none; cursor: pointer; font-family: 'Poppins', sans-serif; font-weight: 600; padding: 12px 28px; border-radius: 10px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
  .btn-primary:hover { background: #e55a24; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(255,107,53,0.35); }
  
  .btn-outline { background: transparent; color: white; border: 2px solid rgba(255,255,255,0.6); cursor: pointer; font-family: 'Poppins', sans-serif; font-weight: 600; padding: 12px 28px; border-radius: 10px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
  .btn-outline:hover { background: rgba(255,255,255,0.15); border-color: white; }
  
  .btn-dark { background: var(--primary); color: white; border: none; cursor: pointer; font-family: 'Poppins', sans-serif; font-weight: 600; padding: 12px 28px; border-radius: 10px; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
  .btn-dark:hover { background: #0e3460; transform: translateY(-2px); box-shadow: 0 8px 20px rgba(10,37,64,0.35); }
  
  .section { padding: 80px 0; }
  .section-alt { background: white; }
  .container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
  
  .section-label { font-family: 'Montserrat', sans-serif; font-weight: 600; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: var(--secondary); margin-bottom: 12px; }
  .section-title { font-size: clamp(28px, 4vw, 42px); font-weight: 800; color: var(--primary); line-height: 1.2; }
  .section-sub { font-size: 17px; color: #64748b; margin-top: 14px; line-height: 1.7; max-width: 580px; }
  
  .badge { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; font-family: 'Montserrat', sans-serif; padding: 4px 10px; border-radius: 20px; }
  
  .tag-sale { background: #dcfce7; color: #15803d; }
  .tag-rent { background: #dbeafe; color: #1d4ed8; }
  .tag-sold { background: #fee2e2; color: #b91c1c; }
  .tag-featured { background: linear-gradient(135deg, var(--secondary), #ff8c5a); color: white; }
  
  .stat-card { background: white; border-radius: 16px; padding: 28px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
  .stat-num { font-size: 42px; font-weight: 900; font-family: 'Poppins', sans-serif; color: var(--primary); line-height: 1; }
  .stat-label { font-size: 14px; color: #64748b; margin-top: 6px; font-weight: 500; }
  
  .nav-link { color: #fff; text-decoration: none; font-weight: 500; font-family: 'Poppins', sans-serif; font-size: 15px; padding: 6px 12px; border-radius: 8px; transition: all 0.2s; cursor: pointer; }
  .nav-link:hover { background: rgba(255,255,255,0.15); }
  .nav-link-dark { color: var(--primary); }
  .nav-link-dark:hover { background: rgba(10,37,64,0.08); }
  
  .input { width: 100%; padding: 12px 16px; border: 2px solid #e2e8f0; border-radius: 10px; font-family: 'Inter', sans-serif; font-size: 15px; outline: none; transition: border 0.2s; }
  .input:focus { border-color: var(--accent); }
  .select { width: 100%; padding: 12px 16px; border: 2px solid #e2e8f0; border-radius: 10px; font-family: 'Inter', sans-serif; font-size: 15px; outline: none; appearance: none; background: white; cursor: pointer; }
  .label { font-size: 13px; font-weight: 600; color: var(--primary); margin-bottom: 6px; display: block; font-family: 'Montserrat', sans-serif; letter-spacing: 0.5px; }
  
  .diagonal-divider { clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%); }
  .diagonal-divider-top { clip-path: polygon(0 15%, 100% 0, 100% 100%, 0 100%); }
  
  .floating-contact { position: fixed; bottom: 32px; right: 32px; z-index: 999; }
  
  .scroll-fade { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
  .scroll-fade.visible { opacity: 1; transform: translateY(0); }
  
  .gradient-overlay { background: linear-gradient(to bottom, transparent 30%, rgba(10,37,64,0.85) 100%); }
  
  .sidebar { background: var(--primary); min-height: 100vh; width: 260px; flex-shrink: 0; }
  .sidebar-link { display: flex; align-items: center; gap: 12px; padding: 12px 20px; color: rgba(255,255,255,0.7); font-family: 'Poppins', sans-serif; font-weight: 500; font-size: 14px; border-radius: 10px; cursor: pointer; transition: all 0.2s; margin: 2px 8px; }
  .sidebar-link:hover { background: rgba(255,255,255,0.1); color: white; }
  .sidebar-link.active { background: var(--secondary); color: white; }
  
  .prop-img { width: 100%; height: 220px; object-fit: cover; }
  
  textarea.input { resize: vertical; min-height: 120px; }
  
  @media (max-width: 768px) { .section { padding: 60px 0; } .stat-num { font-size: 32px; } .sidebar { width: 100%; min-height: auto; } }
  
  .accent-line { width: 56px; height: 4px; background: var(--secondary); border-radius: 4px; margin: 16px 0 24px; }
  
  .hero-shape { position: absolute; border-radius: 50%; background: rgba(255,255,255,0.05); }
  
  .price-tag { font-family: 'Poppins', sans-serif; font-weight: 800; font-size: 22px; color: var(--secondary); }
  
  .prop-card-body { padding: 20px; }
  .prop-address { font-size: 13px; color: #64748b; display: flex; align-items: center; gap: 4px; margin: 6px 0 12px; }
  .prop-features { display: flex; gap: 16px; padding: 12px 0; border-top: 1px solid #f1f5f9; margin-top: 8px; }
  .prop-feat { display: flex; align-items: center; gap: 5px; font-size: 13px; color: #475569; font-weight: 500; }
  
  .search-hero { background: white; border-radius: 20px; padding: 28px; box-shadow: 0 20px 60px rgba(0,0,0,0.15); margin-top: 40px; }
  
  .tab { padding: 10px 20px; border-radius: 8px; cursor: pointer; font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 14px; transition: all 0.2s; border: none; }
  .tab.active { background: var(--primary); color: white; }
  .tab:not(.active) { background: #f1f5f9; color: #64748b; }
  .tab:not(.active):hover { background: #e2e8f0; }
  
  .admin-stat { background: white; border-radius: 14px; padding: 24px; display: flex; align-items: center; gap: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
  .admin-stat-icon { width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
  
  .table-row { display: grid; gap: 0; }
  
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(4px); }
  .modal { background: white; border-radius: 20px; width: 100%; max-width: 620px; max-height: 90vh; overflow-y: auto; box-shadow: 0 30px 80px rgba(0,0,0,0.25); }
  
  .scrollbar-hide::-webkit-scrollbar { display: none; }
`;

// ============================================================
// HOOKS
// ============================================================
function useScrollFade() {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ============================================================
// COMPONENTS
// ============================================================

function PropertyCard({ property, onClick }) {
  const tagClass = { "For Sale": "tag-sale", "For Rent": "tag-rent", "Sold": "tag-sold" };
  return (
    <div className="card" style={{ cursor: "pointer" }} onClick={() => onClick && onClick(property)}>
      <div style={{ position: "relative" }}>
        <img src={property.image} alt={property.title} className="prop-img" />
        <div className="gradient-overlay" style={{ position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 6 }}>
          <span className={`badge ${tagClass[property.listingType] || "tag-sale"}`}>{property.listingType}</span>
          {property.featured && <span className="badge tag-featured">⭐ Featured</span>}
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 14 }}>
          <div className="price-tag" style={{ color: "white", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>
            {fmt(property.price, property.listingType === "For Rent" ? "rent" : "sale")}
          </div>
        </div>
      </div>
      <div className="prop-card-body">
        <div style={{ fontSize: 11, color: "var(--secondary)", fontFamily: "Montserrat, sans-serif", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{property.propertyType}</div>
        <h4 style={{ fontSize: 16, color: "var(--primary)", lineHeight: 1.4 }}>{property.title}</h4>
        <div className="prop-address"><Icon name="mapPin" size={13} /> {property.city}, {property.province}</div>
        <div className="prop-features">
          {property.bedrooms && <span className="prop-feat"><Icon name="bed" size={14} /> {property.bedrooms} bd</span>}
          {property.bathrooms && <span className="prop-feat"><Icon name="bath" size={14} /> {property.bathrooms} ba</span>}
          {property.sqft && <span className="prop-feat"><Icon name="ruler" size={14} /> {property.sqft.toLocaleString()} sqft</span>}
        </div>
        {property.mlsNumber && <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>MLS® {property.mlsNumber}</div>}
      </div>
    </div>
  );
}

function PropertyModal({ property, onClose }) {
  if (!property) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal scrollbar-hide" onClick={e => e.stopPropagation()}>
        <div style={{ position: "relative" }}>
          <img src={property.image} alt={property.title} style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: "20px 20px 0 0" }} />
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "white", border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
            <Icon name="x" size={18} />
          </button>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: "var(--secondary)", fontFamily: "Montserrat, sans-serif", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{property.propertyType} · MLS® {property.mlsNumber}</div>
              <h2 style={{ fontSize: 22, color: "var(--primary)", fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>{property.title}</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#64748b", fontSize: 14, marginTop: 6 }}>
                <Icon name="mapPin" size={14} /> {property.street}, {property.city}, {property.province} {property.postalCode}
              </div>
            </div>
            <div className="price-tag" style={{ fontSize: 26 }}>{fmt(property.price, property.listingType === "For Rent" ? "rent" : "sale")}</div>
          </div>
          <div style={{ display: "flex", gap: 20, margin: "20px 0", padding: "16px 0", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9" }}>
            {property.bedrooms && <div style={{ textAlign: "center" }}><div style={{ fontWeight: 700, fontSize: 18, color: "var(--primary)" }}>{property.bedrooms}</div><div style={{ fontSize: 12, color: "#64748b" }}>Bedrooms</div></div>}
            {property.bathrooms && <div style={{ textAlign: "center" }}><div style={{ fontWeight: 700, fontSize: 18, color: "var(--primary)" }}>{property.bathrooms}</div><div style={{ fontSize: 12, color: "#64748b" }}>Bathrooms</div></div>}
            {property.sqft && <div style={{ textAlign: "center" }}><div style={{ fontWeight: 700, fontSize: 18, color: "var(--primary)" }}>{property.sqft.toLocaleString()}</div><div style={{ fontSize: 12, color: "#64748b" }}>Sqft</div></div>}
            {property.yearBuilt && <div style={{ textAlign: "center" }}><div style={{ fontWeight: 700, fontSize: 18, color: "var(--primary)" }}>{property.yearBuilt}</div><div style={{ fontSize: 12, color: "#64748b" }}>Year Built</div></div>}
          </div>
          <p style={{ color: "#475569", lineHeight: 1.7, fontSize: 15 }}>{property.description}</p>
          {property.features && (
            <div style={{ marginTop: 20 }}>
              <h4 style={{ color: "var(--primary)", marginBottom: 12 }}>Features & Amenities</h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {property.features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#475569" }}>
                    <span style={{ color: "var(--accent)" }}><Icon name="check" size={14} /></span> {f}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ marginTop: 20, padding: 16, background: "#f8f9fa", borderRadius: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {property.propertyTax && <div><div style={{ fontSize: 12, color: "#64748b" }}>Property Tax/yr</div><div style={{ fontWeight: 600, color: "var(--primary)" }}>${property.propertyTax.toLocaleString()}</div></div>}
            {property.condoFees && <div><div style={{ fontSize: 12, color: "#64748b" }}>Condo Fees/mo</div><div style={{ fontWeight: 600, color: "var(--primary)" }}>${property.condoFees}/mo</div></div>}
            {property.lotSize && property.lotSize !== "N/A" && <div><div style={{ fontSize: 12, color: "#64748b" }}>Lot Size</div><div style={{ fontWeight: 600, color: "var(--primary)" }}>{property.lotSize}</div></div>}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <a href={`tel:+${AGENT.phoneRaw}`} className="btn-primary" style={{ flex: 1, justifyContent: "center" }}><Icon name="phone" size={16} /> Call Agent</a>
            <a href={`mailto:${AGENT.email}?subject=Inquiry: ${property.title}`} className="btn-dark" style={{ flex: 1, justifyContent: "center" }}><Icon name="mail" size={16} /> Email Agent</a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Navbar({ page, setPage, isAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? "rgba(10,37,64,0.97)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    padding: "16px 0",
    transition: "all 0.3s",
    boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.15)" : "none"
  };

  const links = [
    { label: "Home", p: "home" },
    { label: "Properties", p: "properties" },
    { label: "About", p: "about" },
    { label: "Blog", p: "blog" },
    { label: "Contact", p: "contact" },
  ];

  return (
    <>
      <nav style={navStyle}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setPage("home")}>
            <div style={{ width: 42, height: 42, background: "var(--secondary)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="home" size={22} />
            </div>
            <div>
              <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, color: "white", fontSize: 17, lineHeight: 1 }}>Aakash Hooda</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", letterSpacing: 1, fontFamily: "Montserrat, sans-serif" }}>REAL ESTATE</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
            {links.map(l => (
              <button key={l.p} className={`nav-link`} style={{ background: page === l.p ? "rgba(255,107,53,0.25)" : "transparent", color: "white", border: "none" }} onClick={() => setPage(l.p)}>{l.label}</button>
            ))}
            <a href={`tel:+${AGENT.phoneRaw}`} className="btn-primary" style={{ marginLeft: 12, fontSize: 14, padding: "10px 20px" }}>
              <Icon name="phone" size={14} /> {AGENT.phone}
            </a>
          </div>
          <button style={{ display: "none", background: "none", border: "none", color: "white", cursor: "pointer" }} className="mobile-menu-btn" onClick={() => setMobileOpen(m => !m)}>
            <Icon name={mobileOpen ? "x" : "menu"} size={26} />
          </button>
        </div>
      </nav>
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
      {mobileOpen && (
        <div style={{ position: "fixed", top: 70, left: 0, right: 0, background: "rgba(10,37,64,0.98)", zIndex: 99, padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
          {links.map(l => (
            <button key={l.p} style={{ background: "none", border: "none", color: "white", fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16, padding: "12px", textAlign: "left", cursor: "pointer", borderRadius: 8 }}
              onClick={() => { setPage(l.p); setMobileOpen(false); }}>{l.label}</button>
          ))}
          <a href={`tel:+${AGENT.phoneRaw}`} className="btn-primary" style={{ marginTop: 8, justifyContent: "center" }}><Icon name="phone" size={15} /> {AGENT.phone}</a>
        </div>
      )}
    </>
  );
}

// ============================================================
// PAGES
// ============================================================

function HomePage({ setPage, setSelectedProperty }) {
  const [activePropType, setActivePropType] = useState("All");
  const [selectedProp, setSelectedProp] = useState(null);
  const f1 = useScrollFade(), f2 = useScrollFade(), f3 = useScrollFade(), f4 = useScrollFade(), f5 = useScrollFade();
  
  const featured = PROPERTIES.filter(p => p.featured);
  const types = ["All", "For Sale", "For Rent", "Detached", "Condo", "Townhouse"];
  const filtered = activePropType === "All" ? PROPERTIES.slice(0, 6) :
    PROPERTIES.filter(p => p.listingType === activePropType || p.propertyType === activePropType).slice(0, 6);

  return (
    <div>
      {/* HERO */}
      <section className="hero-gradient diagonal-divider" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", paddingTop: 80, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <div className="hero-shape" style={{ width: 500, height: 500, top: -150, right: -150, opacity: 0.3 }} />
          <div className="hero-shape" style={{ width: 300, height: 300, bottom: 100, left: -80, opacity: 0.2 }} />
          <div style={{ position: "absolute", top: "20%", right: "5%", width: 180, height: 180, border: "2px solid rgba(255,107,53,0.3)", borderRadius: "50%", animation: "spin 20s linear infinite" }} />
          <div style={{ position: "absolute", bottom: "25%", right: "15%", width: 80, height: 80, background: "rgba(23,195,178,0.2)", borderRadius: 16, transform: "rotate(30deg)" }} />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,107,53,0.15)", border: "1px solid rgba(255,107,53,0.4)", borderRadius: 20, padding: "6px 16px", marginBottom: 20 }}>
              <span style={{ color: "var(--secondary)", fontSize: 13, fontFamily: "Montserrat, sans-serif", fontWeight: 600 }}>🏆 GTA's Trusted Real Estate Expert</span>
            </div>
            <h1 style={{ fontSize: "clamp(38px,5vw,64px)", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: 20 }}>
              Find Your <span style={{ color: "var(--secondary)" }}>Dream Home</span> in Canada
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)", lineHeight: 1.7, marginBottom: 32, maxWidth: 500 }}>
              {AGENT.bio}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }} onClick={() => setPage("properties")}>
                Browse Properties <Icon name="arrowRight" size={18} />
              </button>
              <button className="btn-outline" style={{ fontSize: 16, padding: "14px 32px" }} onClick={() => setPage("contact")}>
                Free Consultation
              </button>
            </div>
            <div style={{ display: "flex", gap: 32, marginTop: 40, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {[{ n: "500+", l: "Properties Sold" }, { n: "$250M+", l: "Total Volume" }, { n: "8 Yrs", l: "Experience" }].map((s, i) => (
                <div key={i}>
                  <div style={{ fontSize: 26, fontWeight: 900, color: "white", fontFamily: "Poppins, sans-serif" }}>{s.n}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ position: "relative" }}>
              <img src={featured[0]?.image} alt="Featured" style={{ borderRadius: 20, width: "100%", height: 340, objectFit: "cover", boxShadow: "0 30px 60px rgba(0,0,0,0.3)" }} />
              <div style={{ position: "absolute", bottom: 20, left: 20, background: "white", borderRadius: 14, padding: "12px 18px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
                <div className="price-tag">{fmt(featured[0]?.price)}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>{featured[0]?.city}, {featured[0]?.province}</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[featured[1], featured[2]].map((p, i) => p && (
                <div key={i} style={{ position: "relative", borderRadius: 14, overflow: "hidden" }}>
                  <img src={p.image} alt={p.title} style={{ width: "100%", height: 160, objectFit: "cover" }} />
                  <div className="gradient-overlay" style={{ position: "absolute", inset: 0 }} />
                  <div style={{ position: "absolute", bottom: 12, left: 12 }}>
                    <div style={{ color: "white", fontWeight: 700, fontSize: 14, fontFamily: "Poppins, sans-serif" }}>{fmt(p.price)}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{p.city}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </section>

      {/* SEARCH BAR */}
      <div className="container" style={{ marginTop: -40, position: "relative", zIndex: 10 }}>
        <div className="search-hero">
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: 14, alignItems: "end" }}>
            <div>
              <label className="label">Search Properties</label>
              <div style={{ position: "relative" }}>
                <input className="input" placeholder="City, address, or postal code..." style={{ paddingLeft: 40 }} />
                <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}><Icon name="search" size={16} /></span>
              </div>
            </div>
            <div>
              <label className="label">Property Type</label>
              <select className="select">
                {["All Types", "Detached", "Condo", "Townhouse", "Semi-Detached"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Listing Type</label>
              <select className="select">
                {["For Sale", "For Rent"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Max Price</label>
              <select className="select">
                {["Any Price", "$500K", "$750K", "$1M", "$1.5M", "$2M+"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <button className="btn-primary" style={{ height: 48, fontSize: 15 }} onClick={() => setPage("properties")}>
              <Icon name="search" size={16} /> Search
            </button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} ref={f1} className="scroll-fade">
            {[
              { icon: "home", n: "500+", l: "Properties Sold", color: "#eff6ff", iconColor: "#1d4ed8" },
              { icon: "users", n: "350+", l: "Happy Clients", color: "#fef3c7", iconColor: "#d97706" },
              { icon: "award", n: "8", l: "Years Experience", color: "#f0fdf4", iconColor: "#16a34a" },
              { icon: "trendUp", n: "$250M+", l: "Total Volume", color: "#fdf4ff", iconColor: "#9333ea" },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div style={{ width: 56, height: 56, background: s.color, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                  <Icon name={s.icon} size={26} className="" style={{ color: s.iconColor }} />
                </div>
                <div className="stat-num">{s.n}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="section section-alt">
        <div className="container">
          <div ref={f2} className="scroll-fade" style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">HAND-PICKED FOR YOU</div>
            <h2 className="section-title" style={{ textAlign: "center" }}>Featured Properties</h2>
            <div className="accent-line" style={{ margin: "14px auto 0" }} />
          </div>
          <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
            {types.map(t => (
              <button key={t} className={`tab ${activePropType === t ? "active" : ""}`} onClick={() => setActivePropType(t)}>{t}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} ref={f3} className="scroll-fade">
            {filtered.map(p => <PropertyCard key={p.id} property={p} onClick={setSelectedProp} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button className="btn-dark" style={{ fontSize: 15, padding: "14px 36px" }} onClick={() => setPage("properties")}>
              View All Listings <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* AGENT BIO */}
      <section className="section" style={{ background: "linear-gradient(135deg, #0A2540 0%, #0e3460 100%)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} ref={f4} className="scroll-fade">
            <div>
              <div className="section-label" style={{ color: "var(--accent)" }}>MEET YOUR AGENT</div>
              <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, color: "white", lineHeight: 1.2 }}>Aakash Hooda</h2>
              <div style={{ width: 56, height: 4, background: "var(--secondary)", borderRadius: 4, margin: "16px 0 24px" }} />
              <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: 16, marginBottom: 24 }}>{AGENT.bio}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                {[
                  "Licensed REALTOR® in Ontario",
                  "8+ Years of GTA Market Experience",
                  "Specializing in Residential & Investment Properties",
                  "Certified First-Time Buyer Specialist",
                  "Multi-Million Dollar Producer"
                ].map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,0.85)", fontSize: 15 }}>
                    <span style={{ width: 24, height: 24, background: "var(--accent)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="check" size={13} /></span>
                    {f}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href={`tel:+${AGENT.phoneRaw}`} className="btn-primary" style={{ fontSize: 15 }}><Icon name="phone" size={15} /> {AGENT.phone}</a>
                <a href={`mailto:${AGENT.email}`} className="btn-outline" style={{ fontSize: 15 }}><Icon name="mail" size={15} /> Email Me</a>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <div style={{ width: 320, height: 380, background: "linear-gradient(135deg, var(--secondary), var(--accent))", borderRadius: "20% 80% 20% 80% / 80% 20% 80% 20%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, boxShadow: "0 30px 60px rgba(0,0,0,0.3)" }}>
                  🏠
                </div>
                <div style={{ position: "absolute", top: -20, right: -20, background: "white", borderRadius: 14, padding: "12px 18px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "var(--primary)", fontFamily: "Poppins" }}>500+</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>Properties Sold</div>
                </div>
                <div style={{ position: "absolute", bottom: 20, left: -30, background: "var(--secondary)", borderRadius: 14, padding: "12px 18px" }}>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "white", fontFamily: "Poppins" }}>⭐ 5.0</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>Client Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-alt">
        <div className="container">
          <div ref={f5} className="scroll-fade" style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">CLIENT STORIES</div>
            <h2 className="section-title" style={{ textAlign: "center" }}>What My Clients Say</h2>
            <div className="accent-line" style={{ margin: "14px auto 0" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="card" style={{ padding: 28 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[...Array(t.rating)].map((_, i) => <Icon key={i} name="star" size={16} style={{ color: "#f59e0b" }} />)}
                </div>
                <p style={{ color: "#475569", lineHeight: 1.7, fontSize: 15, fontStyle: "italic", marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 16, fontFamily: "Poppins" }}>{t.name[0]}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--primary)", fontFamily: "Poppins" }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{t.role} · {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg, var(--secondary), #e55a24)", padding: "70px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, color: "white", marginBottom: 16 }}>Ready to Buy, Sell or Invest?</h2>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 17, marginBottom: 32 }}>Get a FREE, no-obligation market evaluation today.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-outline" style={{ fontSize: 16, padding: "14px 36px" }} onClick={() => setPage("contact")}>Get Free Evaluation</button>
            <a href={`tel:+${AGENT.phoneRaw}`} style={{ background: "white", color: "var(--secondary)", fontFamily: "Poppins", fontWeight: 700, fontSize: 16, padding: "14px 32px", borderRadius: 10, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Icon name="phone" size={16} /> {AGENT.phone}
            </a>
          </div>
        </div>
      </section>

      {selectedProp && <PropertyModal property={selectedProp} onClose={() => setSelectedProp(null)} />}
    </div>
  );
}

function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [listingFilter, setListingFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState(0);
  const [view, setView] = useState("grid");
  const [selected, setSelected] = useState(null);

  const filtered = PROPERTIES.filter(p => {
    const q = search.toLowerCase();
    const matchSearch = !q || p.title.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.province.toLowerCase().includes(q);
    const matchType = typeFilter === "All" || p.propertyType === typeFilter;
    const matchListing = listingFilter === "All" || p.listingType === listingFilter;
    const matchPrice = !maxPrice || p.price <= maxPrice;
    return matchSearch && matchType && matchListing && matchPrice;
  });

  return (
    <div style={{ paddingTop: 80 }}>
      <div style={{ background: "var(--primary)", padding: "60px 0 40px" }}>
        <div className="container">
          <div className="section-label" style={{ color: "var(--accent)" }}>EXPLORE</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "white", marginBottom: 8 }}>Property Listings</h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16 }}>Discover homes across the Greater Toronto Area and beyond</p>
        </div>
      </div>
      <div className="container" style={{ padding: "28px 24px" }}>
        <div style={{ background: "white", borderRadius: 16, padding: 20, marginBottom: 28, boxShadow: "0 4px 20px rgba(0,0,0,0.06)", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr auto", gap: 14, alignItems: "end" }}>
          <div>
            <label className="label">Search</label>
            <div style={{ position: "relative" }}>
              <input className="input" placeholder="City, address, MLS#..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 40 }} />
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }}><Icon name="search" size={16} /></span>
            </div>
          </div>
          <div>
            <label className="label">Property Type</label>
            <select className="select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              {["All", "Detached", "Semi-Detached", "Condo", "Townhouse"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Listing Type</label>
            <select className="select" value={listingFilter} onChange={e => setListingFilter(e.target.value)}>
              {["All", "For Sale", "For Rent", "Sold"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Max Price</label>
            <select className="select" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}>
              <option value={0}>Any Price</option>
              {[500000, 750000, 1000000, 1500000, 2000000, 3000000].map(p => <option key={p} value={p}>${(p/1000).toFixed(0)}K</option>)}
            </select>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{ padding: 10, border: `2px solid ${view === "grid" ? "var(--primary)" : "#e2e8f0"}`, borderRadius: 8, background: view === "grid" ? "var(--primary)" : "white", color: view === "grid" ? "white" : "#64748b", cursor: "pointer" }} onClick={() => setView("grid")}><Icon name="grid" size={18} /></button>
            <button style={{ padding: 10, border: `2px solid ${view === "list" ? "var(--primary)" : "#e2e8f0"}`, borderRadius: 8, background: view === "list" ? "var(--primary)" : "white", color: view === "list" ? "white" : "#64748b", cursor: "pointer" }} onClick={() => setView("list")}><Icon name="list" size={18} /></button>
          </div>
        </div>
        <div style={{ marginBottom: 16, color: "#64748b", fontSize: 14 }}>
          Showing <strong>{filtered.length}</strong> properties
        </div>
        <div style={{ display: "grid", gridTemplateColumns: view === "grid" ? "repeat(3, 1fr)" : "1fr", gap: 24 }}>
          {filtered.map(p => <PropertyCard key={p.id} property={p} onClick={setSelected} />)}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#94a3b8" }}>
            <Icon name="search" size={48} /><p style={{ marginTop: 14, fontSize: 16 }}>No properties found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
      {selected && <PropertyModal property={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function AboutPage() {
  const f1 = useScrollFade(), f2 = useScrollFade(), f3 = useScrollFade();
  return (
    <div style={{ paddingTop: 80 }}>
      <div style={{ background: "var(--primary)", padding: "60px 0 40px" }}>
        <div className="container">
          <div className="section-label" style={{ color: "var(--accent)" }}>GET TO KNOW ME</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "white" }}>About Aakash Hooda</h1>
        </div>
      </div>
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "center" }} ref={f1} className="scroll-fade">
            <div>
              <div style={{ width: "100%", background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: 24, height: 400, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, boxShadow: "0 20px 50px rgba(10,37,64,0.2)" }}>🏙️</div>
            </div>
            <div>
              <div className="section-label">REALTOR® · LICENSE #{AGENT.license}</div>
              <h2 className="section-title">Your GTA Real Estate Expert</h2>
              <div className="accent-line" />
              <p style={{ color: "#475569", lineHeight: 1.8, fontSize: 16, marginBottom: 20 }}>{AGENT.bio}</p>
              <p style={{ color: "#475569", lineHeight: 1.8, fontSize: 16 }}>
                With deep roots in the Greater Toronto Area, Aakash brings an investor's mindset to every transaction. Whether you're buying your first condo, upsizing to a detached home, or building a real estate portfolio, he provides the honest guidance you need to make confident decisions.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
                {[
                  { icon: "mapPin", label: "Service Areas", val: AGENT.areas.join(", ") },
                  { icon: "tag", label: "License", val: `REALTOR® #${AGENT.license}` },
                  { icon: "phone", label: "Phone", val: AGENT.phone },
                  { icon: "mail", label: "Email", val: AGENT.email },
                ].map((s, i) => (
                  <div key={i} style={{ padding: 16, background: "#f8f9fa", borderRadius: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ color: "var(--accent)" }}><Icon name={s.icon} size={15} /></span>
                      <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "Montserrat", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</span>
                    </div>
                    <div style={{ fontSize: 14, color: "var(--primary)", fontWeight: 600, wordBreak: "break-all" }}>{s.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "var(--bg)" }}>
        <div className="container">
          <div ref={f2} className="scroll-fade" style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label">SPECIALIZATIONS</div>
            <h2 className="section-title" style={{ textAlign: "center" }}>Areas of Expertise</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {[
              { icon: "home", title: "Residential", desc: "Detached, semi-detached, and freehold homes across the GTA", color: "#eff6ff" },
              { icon: "building", title: "Condos", desc: "Pre-construction and resale condos in Toronto's most coveted buildings", color: "#fef3c7" },
              { icon: "users", title: "First-Time Buyers", desc: "Patient guidance from pre-approval through closing day", color: "#f0fdf4" },
              { icon: "trendUp", title: "Investment", desc: "Identify income-generating properties with strong ROI potential", color: "#fdf4ff" },
            ].map((s, i) => (
              <div key={i} className="card" style={{ padding: 28, textAlign: "center" }}>
                <div style={{ width: 64, height: 64, background: s.color, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Icon name={s.icon} size={28} />
                </div>
                <h4 style={{ color: "var(--primary)", marginBottom: 10, fontSize: 17 }}>{s.title}</h4>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt" ref={f3}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: "center", marginBottom: 48 }}>Client Testimonials</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="card" style={{ padding: 28 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[...Array(t.rating)].map((_, i) => <Icon key={i} name="star" size={16} />)}
                </div>
                <p style={{ color: "#475569", lineHeight: 1.7, fontSize: 15, fontStyle: "italic", marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontFamily: "Poppins" }}>{t.name[0]}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "var(--primary)", fontFamily: "Poppins" }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{t.role} · {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function BlogPage({ setPage, setBlogPost }) {
  return (
    <div style={{ paddingTop: 80 }}>
      <div style={{ background: "var(--primary)", padding: "60px 0 40px" }}>
        <div className="container">
          <div className="section-label" style={{ color: "var(--accent)" }}>INSIGHTS & TIPS</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "white" }}>Real Estate Blog</h1>
        </div>
      </div>
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
            {BLOG_POSTS.map(post => (
              <div key={post.id} className="card" style={{ cursor: "pointer" }} onClick={() => { setBlogPost(post); setPage("blogpost"); }}>
                <img src={post.image} alt={post.title} style={{ width: "100%", height: 200, objectFit: "cover" }} />
                <div style={{ padding: 24 }}>
                  <span className="badge" style={{ background: "#eff6ff", color: "#1d4ed8", marginBottom: 12 }}>{post.category}</span>
                  <h3 style={{ color: "var(--primary)", fontFamily: "Poppins", fontWeight: 700, fontSize: 18, lineHeight: 1.4, marginBottom: 10 }}>{post.title}</h3>
                  <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{post.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#94a3b8" }}><Icon name="calendar" size={13} /> {post.date}</div>
                    <span style={{ color: "var(--secondary)", fontWeight: 600, fontSize: 14, fontFamily: "Poppins", cursor: "pointer" }}>Read more →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function BlogPostPage({ post, setPage }) {
  if (!post) { setPage("blog"); return null; }
  return (
    <div style={{ paddingTop: 80 }}>
      <div style={{ background: "var(--primary)", padding: "60px 0 40px" }}>
        <div className="container">
          <button style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontFamily: "Poppins", fontWeight: 600, fontSize: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }} onClick={() => setPage("blog")}>
            <Icon name="chevLeft" size={16} /> Back to Blog
          </button>
          <h1 style={{ fontSize: "clamp(24px,3vw,40px)", fontWeight: 800, color: "white", maxWidth: 700 }}>{post.title}</h1>
          <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
            <span className="badge" style={{ background: "rgba(23,195,178,0.2)", color: "var(--accent)" }}>{post.category}</span>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}><Icon name="calendar" size={13} /> {post.date}</span>
          </div>
        </div>
      </div>
      <div className="container" style={{ padding: "48px 24px", maxWidth: 860, margin: "0 auto" }}>
        <img src={post.image} alt={post.title} style={{ width: "100%", height: 360, objectFit: "cover", borderRadius: 20, marginBottom: 40 }} />
        <div style={{ background: "white", borderRadius: 20, padding: 40, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <p style={{ color: "#475569", lineHeight: 1.9, fontSize: 17 }}>{post.excerpt}</p>
          <p style={{ color: "#475569", lineHeight: 1.9, fontSize: 17, marginTop: 20 }}>The Greater Toronto Area real estate market continues to evolve. Understanding current trends, mortgage rates, and neighbourhood dynamics is crucial for making informed decisions. Whether you're a first-time buyer, seasoned investor, or looking to downsize, having the right information and the right agent by your side makes all the difference.</p>
          <p style={{ color: "#475569", lineHeight: 1.9, fontSize: 17, marginTop: 20 }}>If you have any questions about the current market or would like a free home evaluation, don't hesitate to reach out to Aakash Hooda directly.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
            <a href={`tel:+${AGENT.phoneRaw}`} className="btn-primary"><Icon name="phone" size={15} /> {AGENT.phone}</a>
            <a href={`mailto:${AGENT.email}`} className="btn-dark"><Icon name="mail" size={15} /> Email Aakash</a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const f = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const submit = e => { e.preventDefault(); setSubmitted(true); };

  return (
    <div style={{ paddingTop: 80 }}>
      <div style={{ background: "var(--primary)", padding: "60px 0 40px" }}>
        <div className="container">
          <div className="section-label" style={{ color: "var(--accent)" }}>LET'S CONNECT</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "white" }}>Contact Aakash</h1>
        </div>
      </div>
      <section className="section section-alt">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 48 }}>
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: "var(--primary)", fontFamily: "Poppins", marginBottom: 16 }}>Get In Touch</h2>
              <p style={{ color: "#64748b", lineHeight: 1.7, marginBottom: 32 }}>Ready to start your real estate journey? Contact Aakash today for honest, professional guidance tailored to your needs.</p>
              {[
                { icon: "phone", label: "Phone", val: AGENT.phone, href: `tel:+${AGENT.phoneRaw}` },
                { icon: "mail", label: "Email", val: AGENT.email, href: `mailto:${AGENT.email}` },
                { icon: "mapPin", label: "Office", val: AGENT.office, href: null },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 24 }}>
                  <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={c.icon} size={20} style={{ color: "white" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "#94a3b8", fontFamily: "Montserrat", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{c.label}</div>
                    {c.href ? <a href={c.href} style={{ color: "var(--primary)", fontWeight: 600, fontSize: 16, textDecoration: "none" }}>{c.val}</a> : <div style={{ color: "var(--primary)", fontWeight: 600, fontSize: 14 }}>{c.val}</div>}
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 32 }}>
                <div style={{ fontSize: 12, color: "#94a3b8", fontFamily: "Montserrat", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>Follow On Social</div>
                <div style={{ display: "flex", gap: 12 }}>
                  {[{ icon: "fb", href: AGENT.social.facebook }, { icon: "instagram", href: AGENT.social.instagram }, { icon: "linkedin", href: AGENT.social.linkedin }, { icon: "twitter", href: AGENT.social.twitter }].map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{ width: 44, height: 44, background: "var(--primary)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "white", textDecoration: "none" }}>
                      <Icon name={s.icon} size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="card" style={{ padding: 36, boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: 40 }}>
                  <div style={{ width: 72, height: 72, background: "#f0fdf4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                    <Icon name="check" size={36} style={{ color: "#16a34a" }} />
                  </div>
                  <h3 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", fontSize: 22, marginBottom: 12 }}>Message Sent!</h3>
                  <p style={{ color: "#64748b" }}>Aakash will get back to you within 24 hours. You can also reach him directly at <a href={`tel:+${AGENT.phoneRaw}`} style={{ color: "var(--secondary)", fontWeight: 600 }}>{AGENT.phone}</a>.</p>
                  <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <h3 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", fontSize: 20, marginBottom: 24 }}>Send a Message</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <div><label className="label">Your Name</label><input className="input" name="name" placeholder="John Smith" value={form.name} onChange={f} required /></div>
                    <div><label className="label">Email Address</label><input className="input" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={f} required /></div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <div><label className="label">Phone Number</label><input className="input" name="phone" placeholder="(647) 000-0000" value={form.phone} onChange={f} /></div>
                    <div><label className="label">Subject</label>
                      <select className="select" name="subject" value={form.subject} onChange={f}>
                        <option value="">Select subject...</option>
                        {["Buying a Home", "Selling a Home", "Investment Property", "Rental Property", "Market Evaluation", "General Inquiry"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: 24 }}><label className="label">Message</label><textarea className="input" name="message" placeholder={`Hi Aakash, I'm interested in...`} value={form.message} onChange={f} required /></div>
                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "14px" }}>
                    Send Message <Icon name="arrowRight" size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// ADMIN PANEL
// ============================================================
function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const submit = e => {
    e.preventDefault();
    if (email === AGENT.email && pass === "Admin@123") { onLogin(); }
    else setErr("Invalid credentials. Try: realtorahooda@gmail.com / Admin@123");
  };
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, var(--primary) 0%, #0e3460 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "white", borderRadius: 24, padding: 48, width: "100%", maxWidth: 420, boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ width: 64, height: 64, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <Icon name="home" size={28} style={{ color: "white" }} />
          </div>
          <h2 style={{ fontFamily: "Poppins", fontWeight: 800, color: "var(--primary)", fontSize: 24 }}>Admin Login</h2>
          <p style={{ color: "#64748b", fontSize: 14, marginTop: 6 }}>Aakash Hooda Real Estate</p>
        </div>
        {err && <div style={{ background: "#fee2e2", color: "#b91c1c", padding: "12px 16px", borderRadius: 10, fontSize: 14, marginBottom: 20, textAlign: "center" }}>{err}</div>}
        <form onSubmit={submit}>
          <div style={{ marginBottom: 16 }}><label className="label">Email Address</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="realtorahooda@gmail.com" required /></div>
          <div style={{ marginBottom: 24 }}><label className="label">Password</label><input className="input" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" required /></div>
          <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: 14 }}>Login to Admin Panel</button>
        </form>
        <div style={{ marginTop: 20, padding: 14, background: "#f8f9fa", borderRadius: 10, fontSize: 12, color: "#64748b", textAlign: "center" }}>
          Demo: <strong>realtorahooda@gmail.com</strong> / <strong>Admin@123</strong>
        </div>
      </div>
    </div>
  );
}

function AdminPanel({ onLogout }) {
  const [section, setSection] = useState("dashboard");
  const [properties, setProperties] = useState(PROPERTIES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProp, setEditProp] = useState(null);
  const [leads, setLeads] = useState([
    { id: 1, name: "Sarah Johnson", email: "sarah@example.com", phone: "(416) 555-0101", subject: "Buying a Home", date: "2025-03-08", status: "New" },
    { id: 2, name: "Michael Chen", email: "mchen@example.com", phone: "(905) 555-0202", subject: "Selling a Home", date: "2025-03-07", status: "Contacted" },
    { id: 3, name: "Priya Patel", email: "priya@example.com", phone: "(647) 555-0303", subject: "Investment Property", date: "2025-03-06", status: "Qualified" },
    { id: 4, name: "David Williams", email: "david@example.com", phone: "(416) 555-0404", subject: "Market Evaluation", date: "2025-03-05", status: "New" },
  ]);

  const sideLinks = [
    { id: "dashboard", icon: "grid", label: "Dashboard" },
    { id: "properties", icon: "home", label: "Properties" },
    { id: "leads", icon: "users", label: "Leads" },
    { id: "blog", icon: "edit", label: "Blog Posts" },
    { id: "profile", icon: "settings", label: "Profile" },
  ];

  const deleteProp = id => setProperties(prev => prev.filter(p => p.id !== id));

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* SIDEBAR */}
      <aside className="sidebar" style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "28px 20px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
            <div style={{ width: 42, height: 42, background: "var(--secondary)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="home" size={22} /></div>
            <div>
              <div style={{ fontFamily: "Poppins", fontWeight: 800, color: "white", fontSize: 15, lineHeight: 1 }}>Admin Panel</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "Montserrat" }}>AAKASH HOODA RE</div>
            </div>
          </div>
          {sideLinks.map(l => (
            <button key={l.id} className={`sidebar-link ${section === l.id ? "active" : ""}`} onClick={() => setSection(l.id)} style={{ width: "calc(100% - 16px)", justifyContent: "flex-start" }}>
              <Icon name={l.icon} size={18} /> {l.label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: "auto", padding: 20, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, var(--secondary), var(--accent))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Poppins", fontWeight: 700, color: "white" }}>AH</div>
            <div>
              <div style={{ color: "white", fontWeight: 600, fontSize: 13, fontFamily: "Poppins" }}>{AGENT.name}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>Administrator</div>
            </div>
          </div>
          <button className="sidebar-link" style={{ width: "calc(100% - 16px)", justifyContent: "flex-start", color: "#f87171" }} onClick={onLogout}>
            <Icon name="logout" size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, background: "#f1f5f9", overflow: "auto" }}>
        <div style={{ background: "white", padding: "16px 28px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", fontSize: 20 }}>
            {sideLinks.find(l => l.id === section)?.label}
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}><div style={{ width: 8, height: 8, background: "#f87171", borderRadius: "50%", position: "absolute", top: -2, right: -2 }} /><Icon name="bell" size={22} style={{ color: "#64748b" }} /></div>
          </div>
        </div>
        <div style={{ padding: 28 }}>

          {/* DASHBOARD */}
          {section === "dashboard" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginBottom: 28 }}>
                {[
                  { label: "Total Listings", value: properties.length, icon: "home", color: "#eff6ff", iconColor: "#1d4ed8" },
                  { label: "Active Listings", value: properties.filter(p => p.status === "Active").length, icon: "trendUp", color: "#f0fdf4", iconColor: "#16a34a" },
                  { label: "Total Leads", value: leads.length, icon: "users", color: "#fef3c7", iconColor: "#d97706" },
                  { label: "Properties Sold", value: properties.filter(p => p.status === "Sold").length, icon: "award", color: "#fdf4ff", iconColor: "#9333ea" },
                ].map((s, i) => (
                  <div key={i} className="admin-stat">
                    <div className="admin-stat-icon" style={{ background: s.color }}>
                      <Icon name={s.icon} size={24} style={{ color: s.iconColor }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: "var(--primary)", fontFamily: "Poppins" }}>{s.value}</div>
                      <div style={{ fontSize: 13, color: "#64748b" }}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 24 }}>
                <div style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                  <h3 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", marginBottom: 20, fontSize: 16 }}>Recent Listings</h3>
                  {properties.slice(0, 5).map(p => (
                    <div key={p.id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
                      <img src={p.image} alt={p.title} style={{ width: 56, height: 44, objectFit: "cover", borderRadius: 8 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--primary)", fontFamily: "Poppins" }}>{p.title}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{p.city}, {p.province}</div>
                      </div>
                      <div>
                        <div className="price-tag" style={{ fontSize: 15 }}>{fmt(p.price, p.listingType === "For Rent" ? "rent" : "sale")}</div>
                        <span className={`badge ${statusColor(p.listingType)}`} style={{ fontSize: 11 }}>{p.listingType}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                  <h3 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", marginBottom: 20, fontSize: 16 }}>Recent Leads</h3>
                  {leads.map(l => (
                    <div key={l.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                      <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14, fontFamily: "Poppins", flexShrink: 0 }}>{l.name[0]}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--primary)" }}>{l.name}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{l.subject}</div>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 20, background: l.status === "New" ? "#fee2e2" : l.status === "Contacted" ? "#fef3c7" : "#f0fdf4", color: l.status === "New" ? "#b91c1c" : l.status === "Contacted" ? "#d97706" : "#16a34a" }}>{l.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PROPERTIES */}
          {section === "properties" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <div style={{ fontSize: 14, color: "#64748b" }}>{properties.length} total listings</div>
                <button className="btn-primary" onClick={() => setShowAddModal(true)} style={{ fontSize: 14, padding: "10px 20px" }}>
                  <Icon name="plus" size={16} /> Add Listing
                </button>
              </div>
              <div style={{ background: "white", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 100px", gap: 0, padding: "12px 20px", background: "#f8f9fa", borderBottom: "1px solid #e2e8f0" }}>
                  {["Property", "Type", "Price", "Status", "Actions"].map(h => <div key={h} style={{ fontSize: 12, fontWeight: 600, color: "#64748b", fontFamily: "Montserrat", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>)}
                </div>
                {properties.map(p => (
                  <div key={p.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 100px", gap: 0, padding: "14px 20px", borderBottom: "1px solid #f1f5f9", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <img src={p.image} alt={p.title} style={{ width: 56, height: 44, objectFit: "cover", borderRadius: 8 }} />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--primary)", fontFamily: "Poppins" }}>{p.title}</div>
                        <div style={{ fontSize: 12, color: "#94a3b8" }}>{p.city}, {p.province} · MLS® {p.mlsNumber}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 14, color: "#64748b" }}>{p.propertyType}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "var(--secondary)", fontFamily: "Poppins" }}>{fmt(p.price, p.listingType === "For Rent" ? "rent" : "sale")}</div>
                    <div><span className={`badge ${statusColor(p.listingType)}`}>{p.listingType}</span></div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button style={{ background: "#eff6ff", border: "none", borderRadius: 8, padding: 8, cursor: "pointer", color: "#1d4ed8" }} title="Edit" onClick={() => { setEditProp(p); setShowAddModal(true); }}><Icon name="edit" size={14} /></button>
                      <button style={{ background: "#fee2e2", border: "none", borderRadius: 8, padding: 8, cursor: "pointer", color: "#b91c1c" }} title="Delete" onClick={() => deleteProp(p.id)}><Icon name="trash" size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LEADS */}
          {section === "leads" && (
            <div>
              <div style={{ background: "white", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr 120px", padding: "12px 20px", background: "#f8f9fa", borderBottom: "1px solid #e2e8f0" }}>
                  {["Name", "Email", "Phone", "Subject", "Date", "Status"].map(h => <div key={h} style={{ fontSize: 12, fontWeight: 600, color: "#64748b", fontFamily: "Montserrat", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</div>)}
                </div>
                {leads.map(l => (
                  <div key={l.id} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr 120px", padding: "14px 20px", borderBottom: "1px solid #f1f5f9", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{l.name[0]}</div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "var(--primary)" }}>{l.name}</span>
                    </div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{l.email}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{l.phone}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{l.subject}</div>
                    <div style={{ fontSize: 13, color: "#94a3b8" }}>{l.date}</div>
                    <div>
                      <select style={{ border: "1px solid #e2e8f0", borderRadius: 8, padding: "4px 8px", fontSize: 12, color: "#475569", cursor: "pointer" }} value={l.status} onChange={e => setLeads(prev => prev.map(x => x.id === l.id ? { ...x, status: e.target.value } : x))}>
                        {["New", "Contacted", "Qualified", "Closed"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOG */}
          {section === "blog" && (
            <div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
                <button className="btn-primary" style={{ fontSize: 14, padding: "10px 20px" }}><Icon name="plus" size={16} /> New Post</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {BLOG_POSTS.map(post => (
                  <div key={post.id} style={{ background: "white", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                    <img src={post.image} alt={post.title} style={{ width: "100%", height: 160, objectFit: "cover" }} />
                    <div style={{ padding: 18 }}>
                      <span className="badge" style={{ background: "#eff6ff", color: "#1d4ed8", marginBottom: 10, fontSize: 11 }}>{post.category}</span>
                      <h4 style={{ fontSize: 14, fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", marginBottom: 8, lineHeight: 1.4 }}>{post.title}</h4>
                      <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 14 }}>{post.date}</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button style={{ flex: 1, padding: 8, background: "#eff6ff", border: "none", borderRadius: 8, color: "#1d4ed8", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Edit</button>
                        <button style={{ padding: 8, background: "#fee2e2", border: "none", borderRadius: 8, color: "#b91c1c", cursor: "pointer" }}><Icon name="trash" size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE */}
          {section === "profile" && (
            <div style={{ maxWidth: 640 }}>
              <div style={{ background: "white", borderRadius: 16, padding: 32, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 24 }}>
                <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 28, paddingBottom: 28, borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ width: 80, height: 80, background: "linear-gradient(135deg, var(--primary), var(--accent))", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>👤</div>
                  <div>
                    <h3 style={{ fontFamily: "Poppins", fontWeight: 800, color: "var(--primary)", fontSize: 22 }}>{AGENT.name}</h3>
                    <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>REALTOR® License #{AGENT.license}</div>
                    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                      {AGENT.specializations.map(s => <span key={s} className="badge" style={{ background: "#f0fdf4", color: "#16a34a", fontSize: 11 }}>{s}</span>)}
                    </div>
                  </div>
                </div>
                {[
                  { label: "Full Name", val: AGENT.name },
                  { label: "Email", val: AGENT.email },
                  { label: "Phone", val: AGENT.phone },
                  { label: "License #", val: `REALTOR® #${AGENT.license}` },
                  { label: "Years Experience", val: `${AGENT.years} Years` },
                  { label: "Office Address", val: AGENT.office },
                ].map((f, i) => (
                  <div key={i} style={{ marginBottom: 16 }}>
                    <label className="label">{f.label}</label>
                    <input className="input" defaultValue={f.val} style={{ background: "#f8f9fa" }} readOnly />
                  </div>
                ))}
                <div style={{ marginBottom: 20 }}>
                  <label className="label">Bio</label>
                  <textarea className="input" defaultValue={AGENT.bio} style={{ background: "#f8f9fa" }} readOnly />
                </div>
                <button className="btn-primary">Update Profile</button>
              </div>
              <div style={{ background: "white", borderRadius: 16, padding: 28, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <h4 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", marginBottom: 20, fontSize: 16 }}>Change Password</h4>
                <div style={{ marginBottom: 14 }}><label className="label">Current Password</label><input className="input" type="password" placeholder="••••••••" /></div>
                <div style={{ marginBottom: 14 }}><label className="label">New Password</label><input className="input" type="password" placeholder="••••••••" /></div>
                <div style={{ marginBottom: 20 }}><label className="label">Confirm New Password</label><input className="input" type="password" placeholder="••••••••" /></div>
                <button className="btn-dark">Update Password</button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ADD/EDIT PROPERTY MODAL */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => { setShowAddModal(false); setEditProp(null); }}>
          <div className="modal scrollbar-hide" onClick={e => e.stopPropagation()}>
            <div style={{ padding: "24px 28px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontFamily: "Poppins", fontWeight: 700, color: "var(--primary)", fontSize: 18 }}>{editProp ? "Edit Property" : "Add New Property"}</h3>
              <button style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b" }} onClick={() => { setShowAddModal(false); setEditProp(null); }}><Icon name="x" size={20} /></button>
            </div>
            <div style={{ padding: 28 }}>
              <div style={{ marginBottom: 16 }}><label className="label">Property Title</label><input className="input" defaultValue={editProp?.title || ""} placeholder="e.g. Stunning 3-Bed Detached in Oakville" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
                <div><label className="label">Property Type</label><select className="select" defaultValue={editProp?.propertyType || ""}>{["Detached","Semi-Detached","Condo","Townhouse"].map(t=><option key={t}>{t}</option>)}</select></div>
                <div><label className="label">Listing Type</label><select className="select" defaultValue={editProp?.listingType || ""}>{["For Sale","For Rent","Sold"].map(t=><option key={t}>{t}</option>)}</select></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
                <div><label className="label">Price (CAD)</label><input className="input" type="number" defaultValue={editProp?.price || ""} /></div>
                <div><label className="label">Bedrooms</label><input className="input" type="number" defaultValue={editProp?.bedrooms || ""} /></div>
                <div><label className="label">Bathrooms</label><input className="input" type="number" step="0.5" defaultValue={editProp?.bathrooms || ""} /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
                <div><label className="label">Sqft</label><input className="input" type="number" defaultValue={editProp?.sqft || ""} /></div>
                <div><label className="label">MLS® Number</label><input className="input" defaultValue={editProp?.mlsNumber || ""} placeholder="e.g. C9123456" /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
                <div><label className="label">Street Address</label><input className="input" defaultValue={editProp?.street || ""} placeholder="123 Main Street" /></div>
                <div><label className="label">City</label><input className="input" defaultValue={editProp?.city || ""} placeholder="Toronto" /></div>
                <div><label className="label">Province</label><select className="select" defaultValue={editProp?.province || "ON"}>{["ON","BC","AB","QC","MB","SK","NS","NB","NL","PE"].map(p=><option key={p}>{p}</option>)}</select></div>
              </div>
              <div style={{ marginBottom: 20 }}><label className="label">Description</label><textarea className="input" defaultValue={editProp?.description || ""} placeholder="Describe the property..." /></div>
              <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                <button className="btn-dark" style={{ padding: "10px 24px", fontSize: 14 }} onClick={() => { setShowAddModal(false); setEditProp(null); }}>Cancel</button>
                <button className="btn-primary" style={{ padding: "10px 24px", fontSize: 14 }} onClick={() => { setShowAddModal(false); setEditProp(null); }}>
                  {editProp ? "Save Changes" : "Add Listing"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background: "var(--primary)", padding: "60px 0 0" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 48, paddingBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, background: "var(--secondary)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="home" size={22} /></div>
              <div>
                <div style={{ fontFamily: "Poppins", fontWeight: 800, color: "white", fontSize: 17 }}>Aakash Hooda</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "Montserrat", letterSpacing: 1 }}>REAL ESTATE</div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, fontSize: 14, marginBottom: 24 }}>{AGENT.bio.substring(0, 140)}...</p>
            <div style={{ display: "flex", gap: 10 }}>
              {[{ icon: "fb", href: AGENT.social.facebook }, { icon: "instagram", href: AGENT.social.instagram }, { icon: "linkedin", href: AGENT.social.linkedin }, { icon: "twitter", href: AGENT.social.twitter }].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{ width: 38, height: 38, background: "rgba(255,255,255,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.7)", textDecoration: "none", transition: "all 0.2s" }}>
                  <Icon name={s.icon} size={17} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5 style={{ color: "white", fontFamily: "Poppins", fontWeight: 700, marginBottom: 18, fontSize: 15 }}>Quick Links</h5>
            {["home", "properties", "about", "blog", "contact"].map(p => (
              <button key={p} style={{ display: "block", background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", padding: "5px 0", fontSize: 14, fontFamily: "Inter", textAlign: "left", transition: "color 0.2s", textTransform: "capitalize" }} onClick={() => setPage(p)}>{p === "home" ? "Home" : p.charAt(0).toUpperCase() + p.slice(1)}</button>
            ))}
          </div>
          <div>
            <h5 style={{ color: "white", fontFamily: "Poppins", fontWeight: 700, marginBottom: 18, fontSize: 15 }}>Property Types</h5>
            {["Detached Homes", "Condos", "Townhouses", "Semi-Detached", "Investment Properties", "Luxury Estates"].map(t => (
              <div key={t} style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, padding: "5px 0" }}>{t}</div>
            ))}
          </div>
          <div>
            <h5 style={{ color: "white", fontFamily: "Poppins", fontWeight: 700, marginBottom: 18, fontSize: 15 }}>Contact</h5>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <a href={`tel:+${AGENT.phoneRaw}`} style={{ display: "flex", gap: 10, color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: 14, alignItems: "center" }}>
                <Icon name="phone" size={15} /> {AGENT.phone}
              </a>
              <a href={`mailto:${AGENT.email}`} style={{ display: "flex", gap: 10, color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: 14, alignItems: "center", wordBreak: "break-all" }}>
                <Icon name="mail" size={15} /> {AGENT.email}
              </a>
              <div style={{ display: "flex", gap: 10, color: "rgba(255,255,255,0.7)", fontSize: 14, alignItems: "flex-start" }}>
                <Icon name="mapPin" size={15} /> <span>{AGENT.office}</span>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>© 2025 Aakash Hooda Real Estate. All rights reserved. REALTOR® License #{AGENT.license}</div>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Disclaimer"].map(l => <span key={l} style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, cursor: "pointer" }}>{l}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// APP
// ============================================================
export default function App() {
  const [page, setPage] = useState("home");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  // Admin route
  if (page === "admin") {
    if (!adminLoggedIn) return (
      <>
        <style>{STYLES}</style>
        <AdminLogin onLogin={() => setAdminLoggedIn(true)} />
      </>
    );
    return (
      <>
        <style>{STYLES}</style>
        <AdminPanel onLogout={() => { setAdminLoggedIn(false); setPage("home"); }} />
      </>
    );
  }

  const showNav = !["admin"].includes(page);
  const showFooter = !["admin"].includes(page);

  return (
    <>
      <style>{STYLES}</style>
      {showNav && <Navbar page={page} setPage={setPage} isAdmin={isAdmin} />}
      
      <div style={{ minHeight: "100vh" }}>
        {page === "home" && <HomePage setPage={setPage} setSelectedProperty={() => {}} />}
        {page === "properties" && <PropertiesPage />}
        {page === "about" && <AboutPage />}
        {page === "blog" && <BlogPage setPage={setPage} setBlogPost={setSelectedBlogPost} />}
        {page === "blogpost" && <BlogPostPage post={selectedBlogPost} setPage={setPage} />}
        {page === "contact" && <ContactPage />}
      </div>

      {showFooter && <Footer setPage={setPage} />}

      {/* Floating Contact Button */}
      <div className="floating-contact">
        <a href={`tel:+${AGENT.phoneRaw}`} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
          <div style={{ width: 56, height: 56, background: "linear-gradient(135deg, var(--secondary), #e55a24)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 24px rgba(255,107,53,0.5)", animation: "pulse 2s infinite" }}>
            <Icon name="phone" size={22} style={{ color: "white" }} />
          </div>
        </a>
      </div>

      {/* Admin toggle (hidden link) */}
      <div style={{ position: "fixed", bottom: 8, left: 12, zIndex: 998 }}>
        <button onClick={() => setPage("admin")} style={{ background: "rgba(10,37,64,0.15)", border: "none", borderRadius: 8, padding: "6px 12px", fontSize: 11, color: "#64748b", cursor: "pointer", fontFamily: "Montserrat", fontWeight: 600 }}>Admin</button>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 6px 24px rgba(255,107,53,0.5); transform: scale(1); }
          50% { box-shadow: 0 8px 32px rgba(255,107,53,0.7); transform: scale(1.06); }
        }
        @media (max-width: 900px) {
          .container div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; }
          .container div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          .container div[style*="grid-template-columns: 1fr 1.5fr"] { grid-template-columns: 1fr !important; }
          .container div[style*="grid-template-columns: 1fr 1.2fr"] { grid-template-columns: 1fr !important; }
          .container div[style*="grid-template-columns: 1fr 2fr"] { grid-template-columns: 1fr !important; }
          .container div[style*="grid-template-columns: 1.5fr 1fr 1fr 1fr"] { grid-template-columns: 1fr 1fr !important; }
          .container div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .container div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
          .search-hero div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

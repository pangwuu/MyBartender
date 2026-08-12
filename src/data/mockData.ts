export interface Bar {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  phone?: string;
  website?: string;
  hours?: string;
  priceTier?: string;
  externalRating?: number;
  vibeTags?: string[];
  cocktailsCount?: number;
}

export interface Cocktail {
  id: string;
  name: string;
  type: 'STANDARD' | 'SPECIAL';
  description?: string;
  ingredients?: string[];
  price?: number;
  photoUrl?: string;
  barId: string;
  barName?: string;
}

export const MOCK_SYDNEY_BARS: Bar[] = [
  {
    id: 'bar-1',
    name: 'Maybe Sammy',
    address: '115 Harrington St, The Rocks NSW 2000',
    latitude: -33.8601,
    longitude: 151.2078,
    phone: '+61 2 9241 4970',
    website: 'https://maybesammy.com',
    hours: '4:30 PM - 1:00 AM',
    priceTier: '$$$',
    externalRating: 4.8,
    vibeTags: ['Speakeasy', 'Hotel Bar', 'Award-Winning'],
    cocktailsCount: 14,
  },
  {
    id: 'bar-2',
    name: 'The Baxter Inn',
    address: '152-156 Clarence St, Sydney NSW 2000',
    latitude: -33.8698,
    longitude: 151.2061,
    phone: '+61 2 9221 5555',
    website: 'https://thebaxterinn.com',
    hours: '4:00 PM - 1:00 AM',
    priceTier: '$$$',
    externalRating: 4.7,
    vibeTags: ['Whiskey Bar', 'Underground', 'Craft Cocktails'],
    cocktailsCount: 22,
  },
  {
    id: 'bar-3',
    name: 'Cantina OK!',
    address: 'Council Pl, Sydney NSW 2000',
    latitude: -33.8712,
    longitude: 151.2069,
    hours: '4:00 PM - 12:00 AM',
    priceTier: '$$',
    externalRating: 4.9,
    vibeTags: ['Mezcal Bar', 'Micro Bar', 'Casual'],
    cocktailsCount: 8,
  },
  {
    id: 'bar-4',
    name: 'PS40',
    address: '40 Skittle Ln, Sydney NSW 2000',
    latitude: -33.8682,
    longitude: 151.2052,
    phone: '+61 414 256 099',
    website: 'https://ps40bar.com',
    hours: '4:00 PM - 12:00 AM',
    priceTier: '$$',
    externalRating: 4.6,
    vibeTags: ['Experimental', 'Soda Bar', 'Creative'],
    cocktailsCount: 10,
  },
];

export const MOCK_COCKTAILS: Cocktail[] = [
  {
    id: 'c-1',
    name: 'Espresso Martini',
    type: 'STANDARD',
    description: 'Vodka, coffee liqueur, fresh espresso, sugar syrup.',
    ingredients: ['Vodka', 'Kahlúa', 'Espresso', 'Simple Syrup'],
    price: 24,
    barId: 'bar-1',
    barName: 'Maybe Sammy',
  },
  {
    id: 'c-2',
    name: 'Negroni',
    type: 'STANDARD',
    description: 'Equal parts gin, vermouth rosso, and Campari.',
    ingredients: ['Gin', 'Campari', 'Sweet Vermouth'],
    price: 22,
    barId: 'bar-2',
    barName: 'The Baxter Inn',
  },
  {
    id: 'c-3',
    name: 'Margarita',
    type: 'STANDARD',
    description: 'Tequila, triple sec, lime juice.',
    ingredients: ['Blanco Tequila', 'Cointreau', 'Lime Juice', 'Salt'],
    price: 23,
    barId: 'bar-3',
    barName: 'Cantina OK!',
  },
  {
    id: 'c-4',
    name: 'Old Fashioned',
    type: 'STANDARD',
    description: 'Bourbon whiskey, Angostura bitters, sugar cube.',
    ingredients: ['Bourbon', 'Angostura Bitters', 'Sugar', 'Orange Peel'],
    price: 25,
    barId: 'bar-2',
    barName: 'The Baxter Inn',
  },
];

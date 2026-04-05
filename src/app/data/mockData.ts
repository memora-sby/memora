export interface Museum {
  id: string;
  name: string;
  slug: string;
  heroImage: string;
  description: string;
  history: string;
  location: string;
  mapEmbedUrl: string;
  operatingHours: {
    day: string;
    hours: string;
  }[];
  tickets: {
    id: string;
    type: string;
    price: number;
    description: string;
  }[];
  facilities: string[];
  transportation: {
    publicTransport: string[];
    ridehailing: string;
    privateVehicle: string;
  };
  nearbyDining: {
    name: string;
    type: string;
    distance: string;
  }[];
  nearbyFacilities: {
    type: string;
    name: string;
    distance: string;
  }[];
}

export interface TourGuide {
  id: string;
  name: string;
  photo: string;
  languages: string[];
  specialties: string[];
  rating: number;
  reviews: number;
  pricePerHour: number;
  availability: string[];
}

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  category: string;
  museum: string;
  description: string;
  stock: number;
}

export interface Order {
  id: string;
  userId: string;
  date: string;
  total: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  items: {
    type: 'ticket' | 'guide' | 'merchandise';
    name: string;
    quantity: number;
    price: number;
    details?: any;
  }[];
}

export const museums: Museum[] = [
  {
    id: '1',
    name: 'Museum House of Sampoerna',
    slug: 'house-of-sampoerna',
    heroImage: 'https://images.unsplash.com/photo-1565440207-b1a90a70e3c3?w=1200&h=600&fit=crop',
    description: 'A Dutch colonial-style compound showcasing the Sampoerna clove cigarette company\'s history and production.',
    history: 'Built in 1862 as an orphanage, this beautiful Dutch colonial building was acquired by Sampoerna in 1932. Today, it stands as a testament to Indonesia\'s industrial heritage and the role of clove cigarettes in the nation\'s culture. The museum preserves the history of one of Indonesia\'s most iconic brands while showcasing traditional hand-rolling cigarette production techniques.',
    location: 'Jl. Taman Sampoerna No.6, Krembangan Utara, Surabaya',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6!2d112.73!3d-7.24!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTQnMjQuMCJTIDExMsKwNDMnNDguMCJF!5e0!3m2!1sen!2sid!4v1234567890',
    operatingHours: [
      { day: 'Monday - Friday', hours: '09:00 - 16:00' },
      { day: 'Saturday - Sunday', hours: '09:00 - 15:00' }
    ],
    tickets: [
      { id: 't1', type: 'General Admission', price: 0, description: 'Free entry for all visitors' },
      { id: 't2', type: 'Guided Tour', price: 50000, description: 'Includes guided tour and souvenir' }
    ],
    facilities: ['Free WiFi', 'Café', 'Souvenir Shop', 'Photo Spots', 'Parking', 'Wheelchair Access', 'Prayer Room'],
    transportation: {
      publicTransport: ['Bus T1 - Stop at Stasiun Pasar Turi', 'Angkot P - Drop at Jl. Taman Sampoerna'],
      ridehailing: 'Available via Gojek/Grab - search "House of Sampoerna"',
      privateVehicle: 'Parking available on-site. From city center, take Jl. Bubutan towards Krembangan (15 minutes)'
    },
    nearbyDining: [
      { name: 'Rawon Setan', type: 'Traditional Indonesian', distance: '500m' },
      { name: 'Café Venezia', type: 'Café & Bakery', distance: '300m' },
      { name: 'Soto Lamongan Cak Har', type: 'Local Cuisine', distance: '700m' }
    ],
    nearbyFacilities: [
      { type: 'ATM', name: 'BCA ATM', distance: '200m' },
      { type: 'Parking', name: 'Public Parking Lot', distance: 'On-site' },
      { type: 'Gas Station', name: 'Pertamina', distance: '800m' }
    ]
  },
  {
    id: '2',
    name: 'Monumen Kapal Selam',
    slug: 'monumen-kapal-selam',
    heroImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=600&fit=crop',
    description: 'A Soviet-era submarine monument and museum displaying naval history and submarine technology.',
    history: 'KRI Pasopati 410, a Whiskey-class submarine built in 1952, served in the Indonesian Navy from 1962 to 1990. Decommissioned and transformed into a monument in 1998, it now stands as a symbol of Surabaya\'s maritime heritage and military prowess. Visitors can explore the submarine\'s interior and learn about Indonesia\'s naval history.',
    location: 'Jl. Pemuda, Embong Kaliasin, Genteng, Surabaya',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.5!2d112.74!3d-7.26!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTUnMzYuMCJTIDExMsKwNDQnMjQuMCJF!5e0!3m2!1sen!2sid!4v1234567890',
    operatingHours: [
      { day: 'Monday - Thursday', hours: '08:00 - 20:00' },
      { day: 'Friday - Sunday', hours: '08:00 - 21:00' }
    ],
    tickets: [
      { id: 't3', type: 'Adult', price: 15000, description: 'Ages 13 and above' },
      { id: 't4', type: 'Child', price: 10000, description: 'Ages 3-12' },
      { id: 't5', type: 'Family Package', price: 40000, description: '2 adults + 2 children' }
    ],
    facilities: ['Parking', 'Food Court', 'Souvenir Shop', 'Photo Spots', 'Restrooms', 'Prayer Room'],
    transportation: {
      publicTransport: ['Suroboyo Bus - Stop at Monkasel', 'Bemo - Route Joyoboyo-Monkasel'],
      ridehailing: 'Available via Gojek/Grab - search "Monumen Kapal Selam"',
      privateVehicle: 'Located on Jl. Pemuda, main road through city center. Parking available nearby.'
    },
    nearbyDining: [
      { name: 'Zangrandi Ice Cream', type: 'Dessert & Ice Cream', distance: '400m' },
      { name: 'Depot Bu Rudy', type: 'Traditional Surabayan', distance: '1.2km' },
      { name: 'Lontong Balap Pak Gendut', type: 'Street Food', distance: '600m' }
    ],
    nearbyFacilities: [
      { type: 'ATM', name: 'Mandiri & BRI ATM Center', distance: '100m' },
      { type: 'Parking', name: 'Taman Prestasi Parking', distance: '50m' },
      { type: 'Mall', name: 'Tunjungan Plaza', distance: '1km' }
    ]
  },
  {
    id: '3',
    name: 'Museum Sepuluh Nopember',
    slug: 'museum-sepuluh-nopember',
    heroImage: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=1200&h=600&fit=crop',
    description: 'Commemorating the Battle of Surabaya on November 10, 1945, a pivotal moment in Indonesia\'s independence struggle.',
    history: 'Established in 2000, this museum honors the heroes of the Battle of Surabaya (November 10, 1945), one of the heaviest battles during Indonesia\'s struggle for independence. The museum displays dioramas, weapons, documents, and personal belongings of freedom fighters, preserving the spirit of resistance that earned Surabaya the title "City of Heroes."',
    location: 'Jl. Pahlawan, Alun-alun Contong, Bubutan, Surabaya',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.4!2d112.73!3d-7.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTUnMDAuMCJTIDExMsKwNDMnNDguMCJF!5e0!3m2!1sen!2sid!4v1234567890',
    operatingHours: [
      { day: 'Tuesday - Thursday', hours: '08:00 - 15:00' },
      { day: 'Friday', hours: '08:00 - 11:00' },
      { day: 'Saturday - Sunday', hours: '08:00 - 14:00' },
      { day: 'Monday', hours: 'Closed' }
    ],
    tickets: [
      { id: 't6', type: 'General Admission', price: 5000, description: 'Entry for all ages' },
      { id: 't7', type: 'Student Group', price: 3000, description: 'Min. 20 students with ID' }
    ],
    facilities: ['Museum Gallery', 'Diorama Hall', 'Library', 'Parking', 'Prayer Room', 'Restrooms'],
    transportation: {
      publicTransport: ['Suroboyo Bus - Tugu Pahlawan stop', 'Angkot various routes to Tugu Pahlawan'],
      ridehailing: 'Available - search "Museum 10 November Surabaya"',
      privateVehicle: 'Near Tugu Pahlawan monument. Parking available on-site.'
    },
    nearbyDining: [
      { name: 'Nasi Cumi Juanda', type: 'Seafood', distance: '800m' },
      { name: 'Es Teler 77', type: 'Indonesian Dessert', distance: '500m' },
      { name: 'Bebek Goreng Harissa', type: 'Indonesian', distance: '1km' }
    ],
    nearbyFacilities: [
      { type: 'Monument', name: 'Tugu Pahlawan', distance: '100m' },
      { type: 'ATM', name: 'BNI ATM', distance: '300m' },
      { type: 'Parking', name: 'Museum Parking', distance: 'On-site' }
    ]
  },
  {
    id: '4',
    name: 'Museum Mpu Tantular',
    slug: 'museum-mpu-tantular',
    heroImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop',
    description: 'East Java\'s provincial museum housing archaeological artifacts, traditional costumes, and cultural heritage.',
    history: 'Named after Mpu Tantular, the 14th-century Javanese poet who wrote the Kakawin Sutasoma, this museum was established in 1933 and is one of Indonesia\'s oldest provincial museums. It houses over 6,000 collections including Majapahit artifacts, traditional textiles, weaponry, and ethnographic objects representing East Java\'s rich cultural diversity.',
    location: 'Jl. Raya Buduran, Sidoarjo (Near Surabaya border)',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.8!2d112.72!3d-7.29!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTcnMjQuMCJTIDExMsKwNDMnMTIuMCJF!5e0!3m2!1sen!2sid!4v1234567890',
    operatingHours: [
      { day: 'Tuesday - Sunday', hours: '08:00 - 15:00' },
      { day: 'Monday & Public Holidays', hours: 'Closed' }
    ],
    tickets: [
      { id: 't8', type: 'General Admission', price: 5000, description: 'All visitors' },
      { id: 't9', type: 'Photography Pass', price: 10000, description: 'Allows photography inside galleries' }
    ],
    facilities: ['Exhibition Halls', 'Library', 'Auditorium', 'Garden', 'Parking', 'Wheelchair Access', 'Cafeteria'],
    transportation: {
      publicTransport: ['Bus L2 from Surabaya to Sidoarjo - Stop at Buduran'],
      ridehailing: 'Available - approximately 30 minutes from Surabaya center',
      privateVehicle: 'Take toll road towards Sidoarjo, exit at Buduran (20-25 minutes from city center)'
    },
    nearbyDining: [
      { name: 'Rawon Nguling', type: 'Traditional East Java', distance: '2km' },
      { name: 'Bakso President', type: 'Meatball Soup', distance: '1.5km' },
      { name: 'Pecel Madiun Mbak Sum', type: 'Javanese Salad', distance: '1km' }
    ],
    nearbyFacilities: [
      { type: 'ATM', name: 'BRI & BCA ATM', distance: '500m' },
      { type: 'Gas Station', name: 'Shell Buduran', distance: '800m' },
      { type: 'Parking', name: 'Museum Parking Lot', distance: 'On-site' }
    ]
  },
  {
    id: '5',
    name: 'Museum W.R. Soepratman',
    slug: 'museum-wr-soepratman',
    heroImage: 'https://images.unsplash.com/photo-1565440207-b1a90a70e3c3?w=1200&h=600&fit=crop',
    description: 'Dedicated to W.R. Soepratman, composer of Indonesia\'s national anthem "Indonesia Raya".',
    history: 'This museum honors Wage Rudolf Soepratman (1903-1938), the composer of Indonesia\'s national anthem. The building preserves his personal belongings, musical instruments, and documents chronicling his life and the anthem\'s debut at the 1928 Indonesian Youth Congress.',
    location: 'Jl. Mangga No.21, Sawahan, Surabaya',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6!2d112.73!3d-7.27!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1',
    operatingHours: [
      { day: 'Tuesday - Sunday', hours: '08:00 - 14:00' },
      { day: 'Monday', hours: 'Closed' }
    ],
    tickets: [
      { id: 't10', type: 'General Admission', price: 3000, description: 'Entry for all ages' }
    ],
    facilities: ['Music Room', 'Library', 'Photo Gallery', 'Parking', 'Prayer Room'],
    transportation: {
      publicTransport: ['Angkot G route - Sawahan stop'],
      ridehailing: 'Available - search "Museum WR Soepratman"',
      privateVehicle: 'Located in Sawahan area, street parking available'
    },
    nearbyDining: [
      { name: 'Nasi Goreng Jancuk', type: 'Indonesian', distance: '300m' },
      { name: 'Kopi Kenangan', type: 'Café', distance: '400m' }
    ],
    nearbyFacilities: [
      { type: 'ATM', name: 'Mandiri ATM', distance: '200m' },
      { type: 'Parking', name: 'Street Parking', distance: 'On-site' }
    ]
  },
  {
    id: '6',
    name: 'Sanggar Agung Temple',
    slug: 'sanggar-agung-temple',
    heroImage: 'https://images.unsplash.com/photo-1590503034708-b9526b1f1552?w=1200&h=600&fit=crop',
    description: 'A magnificent Chinese temple complex showcasing cultural harmony and architectural beauty.',
    history: 'Built in 1951, Sanggar Agung (Avalokitesvara Graha) is Southeast Asia\'s largest Chinese temple. It combines elements of Buddhism, Taoism, and Confucianism, symbolizing religious harmony. The temple features stunning architecture with intricate carvings and a giant statue of Kwan Im.',
    location: 'Jl. Sukolilo No.100, Kenjeran, Surabaya',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.3!2d112.78!3d-7.23!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1',
    operatingHours: [
      { day: 'Every day', hours: '07:00 - 17:00' }
    ],
    tickets: [
      { id: 't11', type: 'General Admission', price: 0, description: 'Free entry, donations welcome' }
    ],
    facilities: ['Prayer Hall', 'Garden', 'Parking', 'Restrooms', 'Souvenir Shop'],
    transportation: {
      publicTransport: ['Bus route to Kenjeran', 'Angkot to Sukolilo'],
      ridehailing: 'Available - approximately 20 minutes from city center',
      privateVehicle: 'Large parking area available on-site'
    },
    nearbyDining: [
      { name: 'Kenjeran Seafood', type: 'Seafood Restaurant', distance: '1km' },
      { name: 'Sate Kelopo', type: 'Indonesian Satay', distance: '800m' }
    ],
    nearbyFacilities: [
      { type: 'ATM', name: 'BCA ATM', distance: '500m' },
      { type: 'Beach', name: 'Kenjeran Beach', distance: '1.5km' },
      { type: 'Parking', name: 'Temple Parking', distance: 'On-site' }
    ]
  }
];

export const tourGuides: TourGuide[] = [
  {
    id: 'g1',
    name: 'Budi Santoso',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    languages: ['Indonesian', 'English', 'Javanese'],
    specialties: ['Historical Sites', 'Cultural Heritage', 'Colonial Architecture'],
    rating: 4.9,
    reviews: 127,
    pricePerHour: 150000,
    availability: ['2026-04-06', '2026-04-07', '2026-04-08', '2026-04-10', '2026-04-12']
  },
  {
    id: 'g2',
    name: 'Sarah Wijaya',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    languages: ['Indonesian', 'English', 'Mandarin'],
    specialties: ['Museum Tours', 'Art History', 'Photography Guide'],
    rating: 4.8,
    reviews: 93,
    pricePerHour: 175000,
    availability: ['2026-04-06', '2026-04-09', '2026-04-11', '2026-04-13', '2026-04-14']
  },
  {
    id: 'g3',
    name: 'Ahmad Hidayat',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    languages: ['Indonesian', 'English', 'Arabic'],
    specialties: ['Independence History', 'Maritime Heritage', 'Military Museums'],
    rating: 4.7,
    reviews: 81,
    pricePerHour: 140000,
    availability: ['2026-04-07', '2026-04-08', '2026-04-09', '2026-04-11', '2026-04-13']
  },
  {
    id: 'g4',
    name: 'Dewi Lestari',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    languages: ['Indonesian', 'English', 'Dutch'],
    specialties: ['Colonial Heritage', 'Traditional Culture', 'Archaeology'],
    rating: 5.0,
    reviews: 64,
    pricePerHour: 200000,
    availability: ['2026-04-06', '2026-04-10', '2026-04-12', '2026-04-14', '2026-04-15']
  }
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Batik Surabaya T-Shirt',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    price: 125000,
    category: 'Apparel',
    museum: 'House of Sampoerna',
    description: 'Premium cotton t-shirt featuring traditional Surabaya batik patterns',
    stock: 45
  },
  {
    id: 'p2',
    name: 'Submarine Model Kit',
    image: 'https://images.unsplash.com/photo-1572297794856-37728a6c2c9f?w=500&h=500&fit=crop',
    price: 275000,
    category: 'Collectibles',
    museum: 'Monumen Kapal Selam',
    description: 'Detailed 1:400 scale model of KRI Pasopati submarine',
    stock: 23
  },
  {
    id: 'p3',
    name: 'Heroes Day Commemorative Mug',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop',
    price: 65000,
    category: 'Drinkware',
    museum: 'Museum Sepuluh Nopember',
    description: 'Ceramic mug with Tugu Pahlawan design and inspirational quotes',
    stock: 78
  },
  {
    id: 'p4',
    name: 'Traditional Wayang Postcard Set',
    image: 'https://images.unsplash.com/photo-1563657988-c3e583b87e08?w=500&h=500&fit=crop',
    price: 45000,
    category: 'Stationery',
    museum: 'Museum Mpu Tantular',
    description: 'Set of 12 artistic postcards featuring Javanese wayang characters',
    stock: 120
  },
  {
    id: 'p5',
    name: 'Sampoerna Heritage Tote Bag',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop',
    price: 85000,
    category: 'Accessories',
    museum: 'House of Sampoerna',
    description: 'Canvas tote bag with vintage Sampoerna branding',
    stock: 56
  },
  {
    id: 'p6',
    name: 'Museum Collection Book',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop',
    price: 195000,
    category: 'Books',
    museum: 'Museum Mpu Tantular',
    description: 'Hardcover illustrated guide to East Java cultural artifacts',
    stock: 34
  },
  {
    id: 'p7',
    name: 'Surabaya City Map Pin Badge',
    image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500&h=500&fit=crop',
    price: 35000,
    category: 'Accessories',
    museum: 'Museum Sepuluh Nopember',
    description: 'Enamel pin badge featuring iconic Surabaya landmarks',
    stock: 150
  },
  {
    id: 'p8',
    name: 'Heritage Photo Frame',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&h=500&fit=crop',
    price: 145000,
    category: 'Home Decor',
    museum: 'House of Sampoerna',
    description: 'Wooden frame with carved traditional motifs (5x7 inch)',
    stock: 28
  }
];

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'user' | 'admin';
}

export const mockUser: User = {
  id: 'u1',
  email: 'user@memora.id',
  name: 'Guest User',
  phone: '+62 812-3456-7890',
  role: 'user'
};
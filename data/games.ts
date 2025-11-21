export interface Game {
  id: string
  title: string
  description: string
  shortDescription: string
  genre: string[]
  rating: number
  reviews: number
  price: number
  image: string
  featured?: boolean
  trending?: boolean
  releaseDate: string
  developer: string
  platforms: string[]
  mediaGallery: string[]
  stats: {
    playersOnline: number
    totalPlayers: number
    averagePlaytime: string
  }
}

export const games: Game[] = [
  {
    id: '1',
    title: 'Cosmic Quest',
    shortDescription: 'An epic space adventure',
    description: 'Embark on an incredible journey through space in this action-packed RPG. Explore countless worlds, battle fearsome creatures, and uncover ancient secrets.',
    genre: ['Action', 'RPG', 'Adventure'],
    rating: 4.8,
    reviews: 12543,
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1538481143235-5d630a5a7be0?w=400&h=300&fit=crop',
    featured: true,
    trending: true,
    releaseDate: '2023-06-15',
    developer: 'StarForge Studios',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
    mediaGallery: [
      'https://images.unsplash.com/photo-1538481143235-5d630a5a7be0?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542751371-69f46f81ab26?w=800&h=600&fit=crop',
    ],
    stats: {
      playersOnline: 45230,
      totalPlayers: 2500000,
      averagePlaytime: '42 hours',
    },
  },
  {
    id: '2',
    title: 'Shadow Legends',
    shortDescription: 'Dark fantasy masterpiece',
    description: 'Delve into a dark and immersive fantasy world filled with mystery, danger, and untold power. Create your hero and forge your own legend.',
    genre: ['Fantasy', 'RPG', 'Dark'],
    rating: 4.7,
    reviews: 9876,
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    featured: true,
    trending: true,
    releaseDate: '2023-09-22',
    developer: 'DarkMoon Interactive',
    platforms: ['PC', 'PlayStation 5', 'Nintendo Switch'],
    mediaGallery: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop',
    ],
    stats: {
      playersOnline: 32100,
      totalPlayers: 1800000,
      averagePlaytime: '38 hours',
    },
  },
  {
    id: '3',
    title: 'Neon Rush',
    shortDescription: 'High-speed arcade thrills',
    description: 'Race through neon-lit cyberpunk cities at breakneck speeds. Customize your vehicle, compete online, and become the ultimate racer.',
    genre: ['Racing', 'Arcade', 'Cyberpunk'],
    rating: 4.6,
    reviews: 7654,
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1534423654897-1e6a77fe2edb?w=400&h=300&fit=crop',
    trending: true,
    releaseDate: '2024-02-10',
    developer: 'NeonWave Games',
    platforms: ['PC', 'Xbox Series X', 'PlayStation 5'],
    mediaGallery: [
      'https://images.unsplash.com/photo-1534423654897-1e6a77fe2edb?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1514306688989-ababf1a15187?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550721520-45c94f1456c5?w=800&h=600&fit=crop',
    ],
    stats: {
      playersOnline: 56000,
      totalPlayers: 3200000,
      averagePlaytime: '28 hours',
    },
  },
  {
    id: '4',
    title: 'Ethereal Kingdoms',
    shortDescription: 'Magical realm awaits',
    description: 'Enter a breathtaking realm of magic and wonder. Solve ancient puzzles, harness mystical powers, and save the world from darkness.',
    genre: ['Fantasy', 'Adventure', 'Magic'],
    rating: 4.5,
    reviews: 6234,
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1532619675605-1ede6c2b7c50?w=400&h=300&fit=crop',
    releaseDate: '2023-11-05',
    developer: 'Mystic Studios',
    platforms: ['PC', 'Nintendo Switch', 'iOS'],
    mediaGallery: [
      'https://images.unsplash.com/photo-1532619675605-1ede6c2b7c50?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1595225476519-271ce6da7d67?w=800&h=600&fit=crop',
    ],
    stats: {
      playersOnline: 28900,
      totalPlayers: 1200000,
      averagePlaytime: '35 hours',
    },
  },
  {
    id: '5',
    title: 'Mech Warriors',
    shortDescription: 'Giant robot combat',
    description: 'Pilot massive mechs in intense multiplayer battles. Customize your mech, join squads, and dominate the battlefield.',
    genre: ['Action', 'Multiplayer', 'Mecha'],
    rating: 4.4,
    reviews: 5432,
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    trending: true,
    releaseDate: '2024-01-20',
    developer: 'Steel Titan Games',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X'],
    mediaGallery: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551033406-611cf9a28f41?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&h=600&fit=crop',
    ],
    stats: {
      playersOnline: 62000,
      totalPlayers: 2100000,
      averagePlaytime: '31 hours',
    },
  },
  {
    id: '6',
    title: 'Ocean Odyssey',
    shortDescription: 'Underwater exploration game',
    description: 'Explore the mysteries of the deep ocean. Discover strange creatures, hidden treasures, and solve environmental puzzles.',
    genre: ['Adventure', 'Puzzle', 'Exploration'],
    rating: 4.3,
    reviews: 4123,
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    releaseDate: '2023-08-12',
    developer: 'Blue Horizon Studios',
    platforms: ['PC', 'PlayStation 5', 'Nintendo Switch'],
    mediaGallery: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1562183100-dff8fcdf8717?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1539571696357-5a69c006ae38?w=800&h=600&fit=crop',
    ],
    stats: {
      playersOnline: 19800,
      totalPlayers: 950000,
      averagePlaytime: '25 hours',
    },
  },
]

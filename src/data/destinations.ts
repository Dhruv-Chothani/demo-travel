import santorini from "@/assets/dest-santorini.jpg";
import bali from "@/assets/dest-bali.jpg";
import swiss from "@/assets/dest-swiss.jpg";
import tokyo from "@/assets/dest-tokyo.jpg";
import peru from "@/assets/dest-peru.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import dubai from "@/assets/dest-dubai.jpg";
import paris from "@/assets/dest-paris.jpg";

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  price: number;
  rating: number;
  description: string;
  duration: string;
  itinerary: { day: number; title: string; description: string }[];
  reviews: { name: string; rating: number; text: string; date: string }[];
  gallery: string[];
}

export const destinations: Destination[] = [
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    image: santorini,
    price: 1299,
    rating: 4.9,
    description: "Experience the iconic white-washed buildings and breathtaking sunsets of Santorini. Explore volcanic beaches, ancient ruins, and world-class cuisine in this Greek paradise.",
    duration: "7 Days / 6 Nights",
    itinerary: [
      { day: 1, title: "Arrival in Santorini", description: "Airport pickup, hotel check-in, welcome dinner at a cliffside restaurant." },
      { day: 2, title: "Oia Village Tour", description: "Explore the famous blue-domed churches and narrow streets of Oia." },
      { day: 3, title: "Volcanic Island Cruise", description: "Sail to the volcanic islands, swim in hot springs, enjoy sunset on the water." },
      { day: 4, title: "Wine Tasting & Beach Day", description: "Visit local wineries and relax at Red Beach." },
      { day: 5, title: "Ancient Akrotiri", description: "Explore the prehistoric ruins and visit the archaeological museum." },
      { day: 6, title: "Free Day & Spa", description: "Enjoy the hotel spa or explore on your own." },
      { day: 7, title: "Departure", description: "Breakfast and airport transfer." },
    ],
    reviews: [
      { name: "Sarah M.", rating: 5, text: "Absolutely magical! The sunsets were beyond anything I've ever seen.", date: "2025-12-15" },
      { name: "James K.", rating: 5, text: "Perfect honeymoon destination. Every detail was taken care of.", date: "2025-11-20" },
      { name: "Emily R.", rating: 4, text: "Beautiful place, great food. Wish we had more time!", date: "2025-10-05" },
    ],
    gallery: [santorini],
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image: bali,
    price: 899,
    rating: 4.8,
    description: "Discover the spiritual heart of Indonesia with lush rice terraces, ancient temples, and pristine beaches. Bali offers a perfect blend of adventure and relaxation.",
    duration: "8 Days / 7 Nights",
    itinerary: [
      { day: 1, title: "Arrival in Denpasar", description: "Welcome ceremony and transfer to Ubud resort." },
      { day: 2, title: "Tegallalang Rice Terraces", description: "Trek through iconic rice paddies and visit local artisans." },
      { day: 3, title: "Temple Tour", description: "Visit Tirta Empul, Tanah Lot, and Uluwatu temples." },
      { day: 4, title: "Water Sports Day", description: "Surfing, snorkeling, and kayaking at Nusa Dua." },
      { day: 5, title: "Mount Batur Sunrise", description: "Pre-dawn hike to watch sunrise from the volcano summit." },
      { day: 6, title: "Spa & Yoga Retreat", description: "Traditional Balinese spa and yoga session." },
      { day: 7, title: "Beach Club & Nightlife", description: "Relax at Seminyak beach clubs." },
      { day: 8, title: "Departure", description: "Final breakfast and airport transfer." },
    ],
    reviews: [
      { name: "Alex T.", rating: 5, text: "Life-changing experience. The culture is so rich and welcoming.", date: "2025-11-30" },
      { name: "Maria L.", rating: 4, text: "Amazing temples and food. The rice terraces are a must-see.", date: "2025-10-12" },
    ],
    gallery: [bali],
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    image: swiss,
    price: 2199,
    rating: 4.9,
    description: "Majestic mountain peaks, crystal-clear lakes, and charming villages await in the Swiss Alps. Perfect for adventure seekers and nature lovers alike.",
    duration: "6 Days / 5 Nights",
    itinerary: [
      { day: 1, title: "Arrive in Zurich", description: "Transfer to Interlaken, evening lake cruise." },
      { day: 2, title: "Jungfraujoch Excursion", description: "Visit the 'Top of Europe' at 3,454 meters." },
      { day: 3, title: "Adventure Day", description: "Paragliding over Interlaken or hiking trails." },
      { day: 4, title: "Lucerne & Lake Tour", description: "Explore the medieval city and take a steamboat ride." },
      { day: 5, title: "Grindelwald Valley", description: "Scenic train rides and mountain village exploration." },
      { day: 6, title: "Departure", description: "Swiss breakfast and airport transfer." },
    ],
    reviews: [
      { name: "David W.", rating: 5, text: "The views are out of this world. Every moment felt like a postcard.", date: "2025-09-18" },
    ],
    gallery: [swiss],
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: tokyo,
    price: 1599,
    rating: 4.7,
    description: "From neon-lit streets to serene temples, Tokyo is a city of fascinating contrasts. Experience cutting-edge technology alongside centuries-old traditions.",
    duration: "7 Days / 6 Nights",
    itinerary: [
      { day: 1, title: "Arrival in Tokyo", description: "Check in to Shinjuku hotel, explore Shibuya crossing." },
      { day: 2, title: "Traditional Tokyo", description: "Visit Senso-ji temple, Meiji Shrine, and Imperial Palace gardens." },
      { day: 3, title: "Pop Culture Day", description: "Akihabara, Harajuku, and Robot Restaurant." },
      { day: 4, title: "Day Trip to Mt. Fuji", description: "Scenic drive and lake Kawaguchi exploration." },
      { day: 5, title: "Tsukiji & Ginza", description: "Morning market tour and luxury shopping district." },
      { day: 6, title: "Cooking Class & Onsen", description: "Learn sushi making, relax in traditional hot springs." },
      { day: 7, title: "Departure", description: "Final ramen breakfast and airport transfer." },
    ],
    reviews: [
      { name: "Chris P.", rating: 5, text: "Best food I've ever had. The mix of old and new is incredible.", date: "2025-12-01" },
      { name: "Lisa N.", rating: 4, text: "So much to see! Could easily spend a month here.", date: "2025-11-10" },
    ],
    gallery: [tokyo],
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu",
    country: "Peru",
    image: peru,
    price: 1799,
    rating: 4.8,
    description: "Trek through the Andes to one of the world's most iconic archaeological sites. A journey through ancient Incan history in stunning mountain landscapes.",
    duration: "5 Days / 4 Nights",
    itinerary: [
      { day: 1, title: "Arrival in Cusco", description: "Acclimatize to altitude, explore Plaza de Armas." },
      { day: 2, title: "Sacred Valley", description: "Visit Ollantaytambo and Pisac markets." },
      { day: 3, title: "Machu Picchu", description: "Early train to Aguas Calientes, guided citadel tour." },
      { day: 4, title: "Cusco City Tour", description: "Visit Sacsayhuaman and San Pedro market." },
      { day: 5, title: "Departure", description: "Traditional breakfast and airport transfer." },
    ],
    reviews: [
      { name: "Mike D.", rating: 5, text: "A bucket-list experience that exceeded all expectations.", date: "2025-10-20" },
    ],
    gallery: [peru],
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    image: maldives,
    price: 2499,
    rating: 4.9,
    description: "Overwater bungalows, pristine coral reefs, and endless turquoise horizons. The Maldives is the ultimate tropical luxury escape.",
    duration: "6 Days / 5 Nights",
    itinerary: [
      { day: 1, title: "Island Arrival", description: "Seaplane transfer to resort, welcome cocktails." },
      { day: 2, title: "Snorkeling & Diving", description: "Explore vibrant coral reefs and swim with manta rays." },
      { day: 3, title: "Spa Island", description: "Full day spa treatments and overwater yoga." },
      { day: 4, title: "Sunset Cruise", description: "Dolphin watching and private sandbank dinner." },
      { day: 5, title: "Water Sports", description: "Jet skiing, parasailing, and kayaking." },
      { day: 6, title: "Departure", description: "Floating breakfast and seaplane transfer." },
    ],
    reviews: [
      { name: "Rachel G.", rating: 5, text: "Paradise on earth. Worth every penny!", date: "2025-12-10" },
      { name: "Tom H.", rating: 5, text: "The most relaxing vacation we've ever had.", date: "2025-11-25" },
    ],
    gallery: [maldives],
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    image: dubai,
    price: 1899,
    rating: 4.6,
    description: "A city of superlatives — tallest buildings, largest malls, and most luxurious experiences. Dubai blends futuristic architecture with rich Arabian culture.",
    duration: "5 Days / 4 Nights",
    itinerary: [
      { day: 1, title: "Arrival in Dubai", description: "Hotel check-in, evening Dubai Marina walk." },
      { day: 2, title: "City of Gold", description: "Burj Khalifa, Dubai Mall, and Gold Souk." },
      { day: 3, title: "Desert Safari", description: "Dune bashing, camel rides, and Bedouin dinner." },
      { day: 4, title: "Abu Dhabi Day Trip", description: "Sheikh Zayed Mosque and Louvre Abu Dhabi." },
      { day: 5, title: "Departure", description: "Last-minute shopping and airport transfer." },
    ],
    reviews: [
      { name: "Priya S.", rating: 4, text: "An incredible modern city. The desert safari was unforgettable.", date: "2025-10-30" },
    ],
    gallery: [dubai],
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    image: paris,
    price: 1499,
    rating: 4.7,
    description: "The City of Light beckons with its timeless elegance, world-class art, and unforgettable cuisine. From the Eiffel Tower to hidden bistros, Paris never disappoints.",
    duration: "6 Days / 5 Nights",
    itinerary: [
      { day: 1, title: "Bonjour Paris", description: "Hotel check-in in Le Marais, evening Seine cruise." },
      { day: 2, title: "Iconic Landmarks", description: "Eiffel Tower, Arc de Triomphe, Champs-Élysées." },
      { day: 3, title: "Art & Culture", description: "Louvre Museum and Musée d'Orsay." },
      { day: 4, title: "Montmartre & More", description: "Sacré-Cœur, artist square, and wine tasting." },
      { day: 5, title: "Versailles Day Trip", description: "Palace of Versailles and gardens tour." },
      { day: 6, title: "Au Revoir", description: "Croissant breakfast and airport transfer." },
    ],
    reviews: [
      { name: "Anna B.", rating: 5, text: "The most romantic city in the world. Everything was perfect.", date: "2025-11-05" },
      { name: "Mark J.", rating: 4, text: "Incredible food, art, and architecture. A must-visit!", date: "2025-09-28" },
    ],
    gallery: [paris],
  },
];

export const testimonials = [
  { name: "Sarah Johnson", location: "New York, USA", text: "WanderGo made planning our dream vacation so easy! The attention to detail was incredible, and every moment felt perfectly curated.", rating: 5 },
  { name: "Marco Rossi", location: "Milan, Italy", text: "I've traveled with many agencies but WanderGo stands out. Their local guides and hidden gems made all the difference.", rating: 5 },
  { name: "Yuki Tanaka", location: "Osaka, Japan", text: "From booking to the last day, everything was seamless. The customer support was available 24/7. Highly recommend!", rating: 5 },
  { name: "Emma Clarke", location: "London, UK", text: "Our family trip to Bali was unforgettable thanks to WanderGo. They thought of everything, even activities for the kids!", rating: 4 },
];

"use client";

// Function to generate consistent IDs
const generateId = (title: string, category: string) => {
  return `${category.toLowerCase()}-${title.toLowerCase().replace(/\s+/g, '-')}`;
};

const defaultAds = [
  // Sports
  {
    id: generateId("Cricket Bat", "Sports"),
    title: "Cricket Bat",
    description: "English willow, grade A cricket bat.",
    price: 120,
    category: "Sports",
    location: "Lahore",
    image: "/webpicture/ads1.jpeg",
    createdAt: "2025-05-01T08:30:00.000Z"
  },
  {
    id: generateId("Football Kit", "Sports"),
    title: "Football Kit",
    description: "Complete kit with jersey, shorts, and shoes.",
    price: 85,
    category: "Sports",
    location: "Karachi",
    image: "/webpicture/ads2.jpeg",
    createdAt: "2025-05-02T08:30:00.000Z"
  },
  {
    id: generateId("Tennis Racket", "Sports"),
    title: "Tennis Racket",
    description: "Lightweight and durable racket for beginners.",
    price: 60,
    category: "Sports",
    location: "Islamabad",
    image: "/webpicture/ads3.jpeg",
    createdAt: "2025-05-03T08:30:00.000Z"
  },

  // Vehicles
  {
    id: generateId("Honda Civic 2016", "Vehicles"),
    title: "Honda Civic 2016",
    description: "Used car in great condition with low mileage.",
    price: 9500,
    category: "Vehicles",
    location: "Faisalabad",
    image: "/webpicture/ads4.jpeg",
    createdAt: "2025-05-04T08:30:00.000Z"
  },
  {
    id: generateId("Yamaha Bike", "Vehicles"),
    title: "Yamaha Bike",
    description: "125cc engine, recently serviced.",
    price: 1100,
    category: "Vehicles",
    location: "Rawalpindi",
    image: "/webpicture/ads5.jpeg",
    createdAt: "2025-05-05T08:30:00.000Z"
  },
  {
    id: generateId("Electric Scooter", "Vehicles"),
    title: "Electric Scooter",
    description: "Eco-friendly city commuting option.",
    price: 400,
    category: "Vehicles",
    location: "Multan",
    image: "/webpicture/ads6.jpeg",
    createdAt: "2025-05-06T08:30:00.000Z"
  },

  // Mobiles
  {
    id: generateId("iPhone 14", "Mobiles"),
    title: "iPhone 14",
    description: "Brand new, sealed box, 128GB.",
    price: 1000,
    category: "Mobiles",
    location: "Sialkot",
    image: "/webpicture/ads7.jpeg",
    createdAt: "2025-05-07T08:30:00.000Z"
  },
  {
    id: generateId("Samsung Galaxy S23", "Mobiles"),
    title: "Samsung Galaxy S23",
    description: "Excellent condition, includes charger.",
    price: 850,
    category: "Mobiles",
    location: "Peshawar",
    image: "/webpicture/ads8.jpeg",
    createdAt: "2025-05-08T08:30:00.000Z"
  },
  {
    id: generateId("Google Pixel 7", "Mobiles"),
    title: "Google Pixel 7",
    description: "Clean phone, no scratches, 128GB.",
    price: 699,
    category: "Mobiles",
    location: "Quetta",
    image: "/webpicture/ads9.jpeg",
    createdAt: "2025-05-09T08:30:00.000Z"
  },

  // Properties
  {
    id: generateId("2 BHK Apartment", "Properties"),
    title: "2 BHK Apartment",
    description: "Fully furnished apartment in city center.",
    price: 180000,
    category: "Properties",
    location: "Hyderabad",
    image: "/webpicture/ads10.jpeg",
    createdAt: "2025-05-10T08:30:00.000Z"
  },
  {
    id: generateId("Commercial Shop", "Properties"),
    title: "Commercial Shop",
    description: "Ideal for small business, main market area.",
    price: 250000,
    category: "Properties",
    location: "Gujranwala",
    image: "/webpicture/ads11.jpeg",
    createdAt: "2025-05-11T08:30:00.000Z"
  },
  {
    id: generateId("Studio Flat", "Properties"),
    title: "Studio Flat",
    description: "Affordable and well-lit flat.",
    price: 90000,
    category: "Properties",
    location: "Bahawalpur",
    image: "/webpicture/ads12.jpeg",
    createdAt: "2025-05-12T08:30:00.000Z"
  },

  // Fashion
  {
    id: generateId("Leather Jacket", "Fashion"),
    title: "Leather Jacket",
    description: "Genuine leather, size L.",
    price: 130,
    category: "Fashion",
    location: "Lahore",
    image: "/webpicture/ads13.jpeg",
    createdAt: "2025-05-13T08:30:00.000Z"
  },
  {
    id: generateId("Stylish Sneakers", "Fashion"),
    title: "Stylish Sneakers",
    description: "Nike Air, white, size 9.",
    price: 110,
    category: "Fashion",
    location: "Karachi",
    image: "/webpicture/ads14.jpeg",
    createdAt: "2025-05-14T08:30:00.000Z"
  },
  {
    id: generateId("Ladies Handbag", "Fashion"),
    title: "Ladies Handbag",
    description: "Black leather handbag, like new.",
    price: 70,
    category: "Fashion",
    location: "Islamabad",
    image: "/webpicture/ads15.jpeg",
    createdAt: "2025-05-15T08:30:00.000Z"
  },

  // Furniture
  {
    id: generateId("Dining Table", "Furniture"),
    title: "Dining Table",
    description: "6-seater table with glass top.",
    price: 350,
    category: "Furniture",
    location: "Rawalpindi",
    image: "/webpicture/ads16.jpeg",
    createdAt: "2025-05-16T08:30:00.000Z"
  },
  {
    id: generateId("Sofa Set", "Furniture"),
    title: "Sofa Set",
    description: "3-piece sofa in excellent condition.",
    price: 500,
    category: "Furniture",
    location: "Faisalabad",
    image: "/webpicture/ads17.jpeg",
    createdAt: "2025-05-17T08:30:00.000Z"
  },
  {
    id: generateId("Office Chair", "Furniture"),
    title: "Office Chair",
    description: "Ergonomic mesh chair with wheels.",
    price: 120,
    category: "Furniture",
    location: "Peshawar",
    image: "/webpicture/ads18.jpeg",
    createdAt: "2025-05-18T08:30:00.000Z"
  },

  // Books
  {
    id: generateId("Harry Potter Box Set", "Books"),
    title: "Harry Potter Box Set",
    description: "All 7 books, hardcover.",
    price: 85,
    category: "Books",
    location: "Multan",
    image: "/webpicture/ads19.jpeg",
    createdAt: "2025-05-19T08:30:00.000Z"
  },
  {
    id: generateId("CSS Preparation Books", "Books"),
    title: "CSS Preparation Books",
    description: "Complete set of exam prep guides.",
    price: 95,
    category: "Books",
    location: "Quetta",
    image: "/webpicture/ads20.jpeg",
    createdAt: "2025-05-20T08:30:00.000Z"
  },
  {
    id: generateId("Marvel Comics", "Books"),
    title: "Marvel Comics",
    description: "Vintage comic book collection.",
    price: 60,
    category: "Books",
    location: "Sialkot",
    image: "/webpicture/ads21.jpeg",
    createdAt: "2025-05-21T08:30:00.000Z"
  },

  // Electronics
  {
    id: generateId("Samsung Smart TV", "Electronics"),
    title: "Samsung Smart TV",
    description: "50-inch 4K UHD Smart TV.",
    price: 450,
    category: "Electronics",
    location: "Lahore",
    image: "/webpicture/ads22.jpeg",
    createdAt: "2025-05-22T08:30:00.000Z"
  },
  {
    id: generateId("Dell XPS Laptop", "Electronics"),
    title: "Dell XPS Laptop",
    description: "16GB RAM, 512GB SSD, 13-inch.",
    price: 850,
    category: "Electronics",
    location: "Islamabad",
    image: "/webpicture/ads23.jpeg",
    createdAt: "2025-05-23T08:30:00.000Z"
  },
  {
    id: generateId("Bluetooth Speaker", "Electronics"),
    title: "Bluetooth Speaker",
    description: "JBL waterproof Bluetooth speaker.",
    price: 90,
    category: "Electronics",
    location: "Karachi",
    image: "/webpicture/ads24.jpeg",
    createdAt: "2025-05-24T08:30:00.000Z"
  },

  // Toys
  {
    id: generateId("Lego Classic Set", "Toys"),
    title: "Lego Classic Set",
    description: "500 pieces of colorful bricks.",
    price: 65,
    category: "Toys",
    location: "Faisalabad",
    image: "/webpicture/ads25.jpeg",
    createdAt: "2025-05-25T08:30:00.000Z"
  },
  {
    id: generateId("Remote Control Car", "Toys"),
    title: "Remote Control Car",
    description: "Rechargeable, 4WD off-road truck.",
    price: 80,
    category: "Toys",
    location: "Gujrat",
    image: "/webpicture/ads26.jpeg",
    createdAt: "2025-05-26T08:30:00.000Z"
  },
  {
    id: generateId("Educational Toy Set", "Toys"),
    title: "Educational Toy Set",
    description: "Numbers, alphabets, colors set for toddlers.",
    price: 40,
    category: "Toys",
    location: "Bahawalpur",
    image: "/webpicture/ads27.jpeg",
    createdAt: "2025-05-27T08:30:00.000Z"
  },

  // Beauty
  {
    id: generateId("Makeup Kit", "Beauty"),
    title: "Makeup Kit",
    description: "All-in-one branded makeup kit.",
    price: 75,
    category: "Beauty",
    location: "Sargodha",
    image: "/webpicture/ads28.jpeg",
    createdAt: "2025-05-28T08:30:00.000Z"
  },
  {
    id: generateId("Hair Dryer", "Beauty"),
    title: "Hair Dryer",
    description: "Philips Ionic Hair Dryer.",
    price: 55,
    category: "Beauty",
    location: "Okara",
    image: "/webpicture/ads29.jpeg",
    createdAt: "2025-05-29T08:30:00.000Z"
  },
  {
    id: generateId("Skincare Set", "Beauty"),
    title: "Skincare Set",
    description: "Organic facial care combo.",
    price: 95,
    category: "Beauty",
    location: "Kasur",
    image: "/webpicture/ads30.jpeg",
    createdAt: "2025-05-30T08:30:00.000Z"
  },

  // Fitness
  {
    id: generateId("Dumbbell Set", "Fitness"),
    title: "Dumbbell Set",
    description: "20kg adjustable dumbbells.",
    price: 70,
    category: "Fitness",
    location: "Larkana",
    image: "/webpicture/ads31.jpeg",
    createdAt: "2025-05-31T08:30:00.000Z"
  },
  {
    id: generateId("Yoga Mat", "Fitness"),
    title: "Yoga Mat",
    description: "Anti-slip, high-density mat.",
    price: 25,
    category: "Fitness",
    location: "Sheikhupura",
    image: "/webpicture/ads32.jpeg",
    createdAt: "2025-06-01T08:30:00.000Z"
  },
  {
    id: generateId("Treadmill", "Fitness"),
    title: "Treadmill",
    description: "Motorized treadmill with display.",
    price: 550,
    category: "Fitness",
    location: "Sahiwal",
    image: "/webpicture/ads33.jpeg",
    createdAt: "2025-06-02T08:30:00.000Z"
  },

  // Music
  {
    id: generateId("Acoustic Guitar", "Music"),
    title: "Acoustic Guitar",
    description: "Full-size wooden acoustic guitar.",
    price: 150,
    category: "Music",
    location: "Hyderabad",
    image: "/webpicture/ads34.jpeg",
    createdAt: "2025-06-03T08:30:00.000Z"
  },
  {
    id: generateId("Digital Piano", "Music"),
    title: "Digital Piano",
    description: "88-key Yamaha digital piano.",
    price: 300,
    category: "Music",
    location: "Lahore",
    image: "/webpicture/ads35.jpeg",
    createdAt: "2025-06-04T08:30:00.000Z"
  },
  {
    id: generateId("Bluetooth Headphones", "Music"),
    title: "Bluetooth Headphones",
    description: "Noise-cancelling wireless headphones.",
    price: 130,
    category: "Music",
    location: "Karachi",
    image: "/webpicture/ads36.jpeg",
    createdAt: "2025-06-05T08:30:00.000Z"
  }
];

export default defaultAds;

const seedPlants = [
  {
    _id: "plant-1",
    plantName: "Monstera Deliciosa",
    batchNumber: "B-1001",
    batchDate: "2025-04-12",
    stage: "Semi-Mature",
    quantity: 48,
    basePrice: 180,
    currentPrice: 216,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Green Valley Nursery",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Moderate",
    humidity: "High",
    fertilizer: "Liquid Organic",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Air Purifying", "Stress Relief", "Aesthetic Value"],
    careInstructions: [
      "Water thoroughly when topsoil is dry",
      "Wipe broad leaves to maximize light absorption",
      "Avoid direct direct hot sun rays"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Arrived as a fresh plug batch", date: "2025-04-12" },
      { stage: "Semi-Mature", notes: "Developed splits in main leaves", date: "2025-05-15" }
    ]
  },
  {
    _id: "plant-2",
    plantName: "Peace Lily",
    batchNumber: "B-1002",
    batchDate: "2025-05-03",
    stage: "Ready for Sale",
    quantity: 24,
    basePrice: 260,
    currentPrice: 390,
    health: "Needs Care",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1597055181300-e3633a207518?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "High",
    humidity: "Medium",
    fertilizer: "Bloom Boost Liquid",
    growthSpeed: "Medium",
    airPurification: true,
    petFriendly: false,
    benefits: ["Cleans Benzene", "Adds Humidity", "Beautiful Blooms"],
    careInstructions: [
      "Keep soil moist but not soggy",
      "Provide shade or north-facing window light",
      "Watch for drooping leaves as a watering cue"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seedlings planted", date: "2025-05-03" },
      { stage: "Ready for Sale", notes: "Multiple active white flowers showing", date: "2025-06-20" }
    ]
  },
  {
    _id: "plant-3",
    plantName: "Snake Plant",
    batchNumber: "B-1003",
    batchDate: "2025-03-28",
    stage: "Sapling",
    quantity: 15,
    basePrice: 120,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "Low",
    humidity: "Low",
    fertilizer: "Slow Release Granules",
    growthSpeed: "Slow",
    airPurification: true,
    petFriendly: true,
    benefits: ["Oxygen at Night", "Tolerates Neglect", "Fits narrow spaces"],
    careInstructions: [
      "Allow soil to dry out completely between waterings",
      "Avoid getting water in the leaf rosettes",
      "Thrives in almost any light conditions"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Rhizome offsets separated and potted", date: "2025-03-28" }
    ]
  },
  {
    _id: "plant-4",
    plantName: "Marigold",
    batchNumber: "B-1004",
    batchDate: "2025-05-10",
    stage: "Ready for Sale",
    quantity: 60,
    basePrice: 60,
    currentPrice: 90,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Green Valley Nursery",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Organic Potash",
    growthSpeed: "Fast",
    airPurification: false,
    petFriendly: true,
    benefits: ["Repels mosquitoes", "Bright golden blooms", "Vibrant festive value"],
    careInstructions: [
      "Place in full bright daily sun rays",
      "Water soil directly; avoid wetting foliage",
      "Pinch back active shoots to encourage branching"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seeds germinated under nursery shade", date: "2025-05-10" }
    ]
  },
  {
    _id: "plant-5",
    plantName: "Daisy",
    batchNumber: "B-1005",
    batchDate: "2025-05-12",
    stage: "Ready for Sale",
    quantity: 40,
    basePrice: 80,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Balanced NPK liquid",
    growthSpeed: "Medium",
    airPurification: false,
    petFriendly: true,
    benefits: ["Pollinator Magnet", "Low maintenance", "Delightful accents"],
    careInstructions: [
      "Ensure well-draining garden soil",
      "Water whenever top 1 inch is dry",
      "Remove spent flower heads (deadhead) regularly"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Plugs potted in nursery rows", date: "2025-05-12" }
    ]
  },
  {
    _id: "plant-6",
    plantName: "Jasmine",
    batchNumber: "B-1006",
    batchDate: "2025-04-18",
    stage: "Semi-Mature",
    quantity: 30,
    basePrice: 130,
    currentPrice: 156,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Evergreen Supplies",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "High",
    humidity: "High",
    fertilizer: "Slow-release Organic Pellets",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Exotic fragrance", "Natural stress reliever", "Climbing climber design"],
    careInstructions: [
      "Provide a trellis or stake support structure",
      "Keep soil moist; mist leaves on dry days",
      "Prune immediately after flowering season ends"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Vine cuttings rooted in coco-peat", date: "2025-04-18" }
    ]
  },
  {
    _id: "plant-7",
    plantName: "Tulip",
    batchNumber: "B-1007",
    batchDate: "2025-03-10",
    stage: "Ready for Sale",
    quantity: 20,
    basePrice: 200,
    currentPrice: 300,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Moderate",
    humidity: "Low",
    fertilizer: "Bulb Starter Feed",
    growthSpeed: "Medium",
    airPurification: false,
    petFriendly: false,
    benefits: ["Striking cup-shape bloom", "Premium spring aesthetic", "Gift favourite"],
    careInstructions: [
      "Plant in cool potting soil locations",
      "Do not water logs; roots are prone to bulb rot",
      "Provide afternoon shade to prolong blossom duration"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Bulbs sprouted in cold-frames", date: "2025-03-10" }
    ]
  },
  {
    _id: "plant-8",
    plantName: "Sunflower",
    batchNumber: "B-1008",
    batchDate: "2025-05-01",
    stage: "Ready for Sale",
    quantity: 35,
    basePrice: 80,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Green Valley Nursery",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "High",
    humidity: "Medium",
    fertilizer: "High-Nitrogen Composts",
    growthSpeed: "Fast",
    airPurification: false,
    petFriendly: true,
    benefits: ["Helps bees populate", "Giant cheerful blooms", "Edible seeds yield"],
    careInstructions: [
      "Requires minimum 6-8 hours of direct hot sun",
      "Stake tall stems in windy areas to avoid snapping",
      "Water deeply around root zone weekly"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Quick germinating seeds potted", date: "2025-05-01" }
    ]
  },
  {
    _id: "plant-9",
    plantName: "Tulsi (Holy Basil)",
    batchNumber: "B-1009",
    batchDate: "2025-04-05",
    stage: "Ready for Sale",
    quantity: 50,
    basePrice: 50,
    currentPrice: 75,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "High",
    fertilizer: "Neem Cake Organic",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: true,
    benefits: ["Medicinal leaves", "Purifies surrounding air", "Aromatic environment"],
    careInstructions: [
      "Place in bright sunny balconies or windows",
      "Pinch off leaf node tips to increase bushiness",
      "Protect from freezing cold winter drafts"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seedlings separated into 4-inch clay pots", date: "2025-04-05" }
    ]
  },
  {
    _id: "plant-10",
    plantName: "Aloe Vera",
    batchNumber: "B-1010",
    batchDate: "2025-03-15",
    stage: "Ready for Sale",
    quantity: 45,
    basePrice: 100,
    currentPrice: 150,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Green Valley Nursery",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Low",
    humidity: "Low",
    fertilizer: "Succulent Organic Feed",
    growthSpeed: "Slow",
    airPurification: true,
    petFriendly: false,
    benefits: ["Medicinal soothing gel", "Highly drought resistant", "Oxygenates bedroom air"],
    careInstructions: [
      "Only water when potting mix is completely bone dry",
      "Provide bright indirect filtered sunlight",
      "Ensure container has large bottom drain outlets"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Offsets divided from mother plant", date: "2025-03-15" }
    ]
  },
  {
    _id: "plant-11",
    plantName: "Golden Pothos",
    batchNumber: "B-1011",
    batchDate: "2025-05-02",
    stage: "Sapling",
    quantity: 60,
    basePrice: 90,
    currentPrice: 90,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1596547610122-e42426f5d8d7?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Compost tea spray",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Cleans formaldehyde", "Vining hanging baskets look", "Hard to kill"],
    careInstructions: [
      "Thrives in almost any indoor room location",
      "Let soil dry slightly before next watering",
      "Trim trails to maintain compact bushy form"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Node cuttings rooted in fresh peat", date: "2025-05-02" }
    ]
  }
];

const seedSuppliers = [
  {
    _id: "supplier-1",
    supplierName: "Green Valley Nursery",
    phone: "+91 98765 43210",
    address: "Haryana, India",
    email: "contact@greenvalley.com",
    rating: 4.8,
    orders: [
      { orderId: "ORD-9921", date: "2025-04-10", amount: 4800, status: "Delivered" },
      { orderId: "ORD-9988", date: "2025-06-01", amount: 6200, status: "Delivered" }
    ],
    purchaseHistory: [
      { itemName: "Monstera plugs", quantity: 50, cost: 3500, date: "2025-04-10" },
      { itemName: "Organic Compost", quantity: 30, cost: 1300, date: "2025-04-10" }
    ]
  },
  {
    _id: "supplier-2",
    supplierName: "Bloom Supply Co.",
    phone: "+91 99876 54321",
    address: "Pune, India",
    email: "sales@bloomsupply.co",
    rating: 4.9,
    orders: [
      { orderId: "ORD-8812", date: "2025-05-01", amount: 3200, status: "Delivered" }
    ],
    purchaseHistory: [
      { itemName: "Peace Lily plugs", quantity: 30, cost: 2400, date: "2025-05-01" }
    ]
  },
  {
    _id: "supplier-3",
    supplierName: "Evergreen Supplies",
    phone: "+91 88776 65544",
    address: "Kerala, India",
    email: "wholesale@evergreens.in",
    rating: 4.7,
    orders: [
      { orderId: "ORD-7162", date: "2025-03-25", amount: 1500, status: "Delivered" }
    ],
    purchaseHistory: [
      { itemName: "Snake Plant cuttings", quantity: 20, cost: 1200, date: "2025-03-25" }
    ]
  }
];

const seedMaterials = [
  {
    _id: "material-1",
    materialName: "Organic Soil Mix",
    quantity: 250,
    unit: "Kg",
    category: "Soil",
    price: 45,
    supplier: "Green Valley Nursery",
  },
  {
    _id: "material-2",
    materialName: "NPK Fertilizer",
    quantity: 18,
    unit: "Bags",
    category: "Nutrition",
    price: 120,
    supplier: "Bloom Supply Co.",
  },
  {
    _id: "material-3",
    materialName: "Terracotta Pots",
    quantity: 34,
    unit: "Units",
    category: "Containers",
    price: 80,
    supplier: "Evergreen Supplies",
  },
  {
    _id: "material-4",
    materialName: "Organic Compost",
    quantity: 320,
    unit: "Kg",
    category: "Organic Matter",
    price: 35,
    supplier: "Green Valley Nursery"
  }
];

const state = {
  plants: [
  {
    plantName: "Monstera Deliciosa",
    batchNumber: "B-1001",
    batchDate: new Date("2025-04-12"),
    stage: "Semi-Mature",
    quantity: 48,
    basePrice: 180,
    currentPrice: 216,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Green Valley Nursery",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Moderate",
    humidity: "High",
    fertilizer: "Liquid Organic",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Air Purifying", "Stress Relief", "Aesthetic Value"],
    careInstructions: [
      "Water thoroughly when topsoil is dry",
      "Wipe broad leaves to maximize light absorption",
      "Avoid direct direct hot sun rays"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Arrived as a fresh plug batch", date: new Date("2025-04-12") },
      { stage: "Semi-Mature", notes: "Developed splits in main leaves", date: new Date("2025-05-15") }
    ]
  },
  {
    plantName: "Peace Lily",
    batchNumber: "B-1002",
    batchDate: new Date("2025-05-03"),
    stage: "Ready for Sale",
    quantity: 24,
    basePrice: 260,
    currentPrice: 390,
    health: "Needs Care",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1695556557825-97adbe470fd6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sunlight: "Low Light",
    water: "High",
    humidity: "Medium",
    fertilizer: "Bloom Boost Liquid",
    growthSpeed: "Medium",
    airPurification: true,
    petFriendly: false,
    benefits: ["Cleans Benzene", "Adds Humidity", "Beautiful Blooms"],
    careInstructions: [
      "Keep soil moist but not soggy",
      "Provide shade or north-facing window light",
      "Watch for drooping leaves as a watering cue"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seedlings planted", date: new Date("2025-05-03") },
      { stage: "Ready for Sale", notes: "Multiple active white flowers showing", date: new Date("2025-06-20") }
    ]
  },
  {
    plantName: "Snake Plant",
    batchNumber: "B-1003",
    batchDate: new Date("2025-03-28"),
    stage: "Sapling",
    quantity: 15,
    basePrice: 120,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "Low",
    humidity: "Low",
    fertilizer: "Slow Release Granules",
    growthSpeed: "Slow",
    airPurification: true,
    petFriendly: true,
    benefits: ["Oxygen at Night", "Tolerates Neglect", "Fits narrow spaces"],
    careInstructions: [
      "Allow soil to dry out completely between waterings",
      "Avoid getting water in the leaf rosettes",
      "Thrives in almost any light conditions"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Rhizome offsets separated and potted", date: new Date("2025-03-28") }
    ]
  },
  {
    plantName: "Marigold",
    batchNumber: "B-1004",
    batchDate: new Date("2025-05-10"),
    stage: "Ready for Sale",
    quantity: 60,
    basePrice: 60,
    currentPrice: 90,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Green Valley Nursery",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Organic Potash",
    growthSpeed: "Fast",
    airPurification: false,
    petFriendly: true,
    benefits: ["Repels mosquitoes", "Bright golden blooms", "Vibrant festive value"],
    careInstructions: [
      "Place in full bright daily sun rays",
      "Water soil directly; avoid wetting foliage",
      "Pinch back active shoots to encourage branching"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seeds germinated under nursery shade", date: new Date("2025-05-10") }
    ]
  },
  {
    plantName: "Daisy",
    batchNumber: "B-1005",
    batchDate: new Date("2025-05-12"),
    stage: "Ready for Sale",
    quantity: 40,
    basePrice: 80,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1560717789-0ac7c58ac90a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Balanced NPK liquid",
    growthSpeed: "Medium",
    airPurification: false,
    petFriendly: true,
    benefits: ["Pollinator Magnet", "Low maintenance", "Delightful accents"],
    careInstructions: [
      "Ensure well-draining garden soil",
      "Water whenever top 1 inch is dry",
      "Remove spent flower heads (deadhead) regularly"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Plugs potted in nursery rows", date: new Date("2025-05-12") }
    ]
  },
  {
    plantName: "Jasmine",
    batchNumber: "B-1006",
    batchDate: new Date("2025-04-18"),
    stage: "Semi-Mature",
    quantity: 30,
    basePrice: 130,
    currentPrice: 156,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Evergreen Supplies",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "High",
    humidity: "High",
    fertilizer: "Slow-release Organic Pellets",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Exotic fragrance", "Natural stress reliever", "Climbing climber design"],
    careInstructions: [
      "Provide a trellis or stake support structure",
      "Keep soil moist; mist leaves on dry days",
      "Prune immediately after flowering season ends"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Vine cuttings rooted in coco-peat", date: new Date("2025-04-18") }
    ]
  },
  {
    plantName: "Tulip",
    batchNumber: "B-1007",
    batchDate: new Date("2025-03-10"),
    stage: "Ready for Sale",
    quantity: 20,
    basePrice: 200,
    currentPrice: 300,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Bloom Supply Co.",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Moderate",
    humidity: "Low",
    fertilizer: "Bulb Starter Feed",
    growthSpeed: "Medium",
    airPurification: false,
    petFriendly: false,
    benefits: ["Striking cup-shape bloom", "Premium spring aesthetic", "Gift favourite"],
    careInstructions: [
      "Plant in cool potting soil locations",
      "Do not water logs; roots are prone to bulb rot",
      "Provide afternoon shade to prolong blossom duration"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Bulbs sprouted in cold-frames", date: new Date("2025-03-10") }
    ]
  },
  {
    plantName: "Sunflower",
    batchNumber: "B-1008",
    batchDate: new Date("2025-05-01"),
    stage: "Ready for Sale",
    quantity: 35,
    basePrice: 80,
    currentPrice: 120,
    health: "Healthy",
    floweringSeason: true,
    supplier: "Green Valley Nursery",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=600&fit=crop",
    sunlight: "Direct Sunlight",
    water: "High",
    humidity: "Medium",
    fertilizer: "High-Nitrogen Composts",
    growthSpeed: "Fast",
    airPurification: false,
    petFriendly: true,
    benefits: ["Helps bees populate", "Giant cheerful blooms", "Edible seeds yield"],
    careInstructions: [
      "Requires minimum 6-8 hours of direct hot sun",
      "Stake tall stems in windy areas to avoid snapping",
      "Water deeply around root zone weekly"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Quick germinating seeds potted", date: new Date("2025-05-01") }
    ]
  },
  {
    plantName: "Tulsi (Holy Basil)",
    batchNumber: "B-1009",
    batchDate: new Date("2025-04-05"),
    stage: "Ready for Sale",
    quantity: 50,
    basePrice: 50,
    currentPrice: 75,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1665479754958-1a8bdc47cc0d?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    sunlight: "Direct Sunlight",
    water: "Moderate",
    humidity: "High",
    fertilizer: "Neem Cake Organic",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: true,
    benefits: ["Medicinal leaves", "Purifies surrounding air", "Aromatic environment"],
    careInstructions: [
      "Place in bright sunny balconies or windows",
      "Pinch off leaf node tips to increase bushiness",
      "Protect from freezing cold winter drafts"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Seedlings separated into 4-inch clay pots", date: new Date("2025-04-05") }
    ]
  },
  {
    plantName: "Aloe Vera",
    batchNumber: "B-1010",
    batchDate: new Date("2025-03-15"),
    stage: "Ready for Sale",
    quantity: 45,
    basePrice: 100,
    currentPrice: 150,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Green Valley Nursery",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=600&h=600&fit=crop",
    sunlight: "Indirect Light",
    water: "Low",
    humidity: "Low",
    fertilizer: "Succulent Organic Feed",
    growthSpeed: "Slow",
    airPurification: true,
    petFriendly: false,
    benefits: ["Medicinal soothing gel", "Highly drought resistant", "Oxygenates bedroom air"],
    careInstructions: [
      "Only water when potting mix is completely bone dry",
      "Provide bright indirect filtered sunlight",
      "Ensure container has large bottom drain outlets"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Offsets divided from mother plant", date: new Date("2025-03-15") }
    ]
  },
  {
    plantName: "Golden Pothos",
    batchNumber: "B-1011",
    batchDate: new Date("2025-05-02"),
    stage: "Sapling",
    quantity: 60,
    basePrice: 90,
    currentPrice: 90,
    health: "Healthy",
    floweringSeason: false,
    supplier: "Evergreen Supplies",
    category: "Indoor",
    image: "https://images.unsplash.com/photo-1596547610122-e42426f5d8d7?w=600&h=600&fit=crop",
    sunlight: "Low Light",
    water: "Moderate",
    humidity: "Medium",
    fertilizer: "Compost tea spray",
    growthSpeed: "Fast",
    airPurification: true,
    petFriendly: false,
    benefits: ["Cleans formaldehyde", "Vining hanging baskets look", "Hard to kill"],
    careInstructions: [
      "Thrives in almost any indoor room location",
      "Let soil dry slightly before next watering",
      "Trim trails to maintain compact bushy form"
    ],
    growthTimeline: [
      { stage: "Sapling", notes: "Node cuttings rooted in fresh peat", date: new Date("2025-05-02") }
    ]
  }
],
  suppliers: [...seedSuppliers],
  materials: [...seedMaterials],
};

const clone = (value) => JSON.parse(JSON.stringify(value));
const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

const calculateCurrentPrice = (payload) => {
  const basePrice = Number(payload.basePrice || 0);
  let currentPrice = basePrice;

  if (payload.stage === "Semi-Mature") {
    currentPrice = basePrice * 1.2;
  }

  if (payload.stage === "Ready for Sale") {
    currentPrice = basePrice * 1.5;
  }

  if (payload.stage === "Flowering") {
    currentPrice = basePrice * 1.55;
  }

  if (payload.floweringSeason) {
    currentPrice *= 1.25;
  }

  return Math.round(currentPrice);
};

const getCollection = (collection) => clone(state[collection] || []);

const createItem = (collection, payload) => {
  const normalized = { ...payload };
  if (collection === "plants") {
    normalized.currentPrice = calculateCurrentPrice(normalized);
  }

  const item = {
    ...normalized,
    _id: normalized._id || makeId(collection),
  };

  state[collection].unshift(item);
  return clone(item);
};

const getItems = (collection) => getCollection(collection);

const getItemById = (collection, id) => {
  const item = state[collection].find((entry) => entry._id === id);
  return item ? clone(item) : null;
};

const updateItem = (collection, id, updates) => {
  const index = state[collection].findIndex((entry) => entry._id === id);
  if (index === -1) return null;

  const current = state[collection][index];
  const next = {
    ...current,
    ...updates,
    _id: current._id,
  };

  if (collection === "plants") {
    next.currentPrice = calculateCurrentPrice(next);
  }

  state[collection][index] = next;
  return clone(next);
};

const deleteItem = (collection, id) => {
  const index = state[collection].findIndex((entry) => entry._id === id);
  if (index === -1) return false;

  state[collection].splice(index, 1);
  return true;
};

module.exports = {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  calculateCurrentPrice,
};

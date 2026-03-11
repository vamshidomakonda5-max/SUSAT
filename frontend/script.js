// =====================================
// CONFIG – API base URL (backend)
// =====================================
const API_BASE = "http://localhost:5000/api";

// =====================================
// DESTINATION DATA – 12 USA places
// =====================================
const destinations = [
  {
    id: 1,
    name: "New York City, New York",
    type: "city",
    avgFlightCost: 450,
    avgHotelPerNight: 170,
    dailyFoodCost: 70,
    bestFor: ["city", "nightlife", "shopping"],
    short: "Skyscrapers, Times Square, Central Park and world-class museums.",
    image: "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg",
    hotels: [
      {
        name: "Pod Times Square",
        type: "Budget",
        price: "$120–160 / night",
        rating: 4.3,
        image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg"
      },
      {
        name: "citizenM Times Square",
        type: "Mid-range",
        price: "$180–230 / night",
        rating: 4.6,
        image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg"
      },
      {
        name: "The Plaza Hotel",
        type: "Luxury",
        price: "$600+ / night",
        rating: 4.7,
        image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
      }
    ],
    foods: [
      {
        name: "Joe's Pizza",
        type: "Pizza · Casual",
        price: "$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
      },
      {
        name: "Katz's Delicatessen",
        type: "Deli · Famous",
        price: "$$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/327158/pexels-photo-327158.jpeg"
      },
      {
        name: "Los Tacos No. 1",
        type: "Mexican · Tacos",
        price: "$",
        rating: 4.8,
        image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
      }
    ]
  },
  {
    id: 2,
    name: "Los Angeles, California",
    type: "city",
    avgFlightCost: 430,
    avgHotelPerNight: 180,
    dailyFoodCost: 75,
    bestFor: ["city", "beach", "roadtrip"],
    short: "Hollywood, Santa Monica beach and nearby road trip routes.",
    image: "https://images.pexels.com/photos/248797/pexels-photo-248797.jpeg",
    hotels: [
      {
        name: "HI Santa Monica Hostel",
        type: "Budget",
        price: "$70–110 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
      },
      {
        name: "The LINE Hotel",
        type: "Trendy mid-range",
        price: "$190–260 / night",
        rating: 4.3,
        image: "https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg"
      },
      {
        name: "Fairmont Miramar",
        type: "Luxury · Ocean views",
        price: "$400+ / night",
        rating: 4.5,
        image: "https://images.pexels.com/photos/261187/pexels-photo-261187.jpeg"
      }
    ],
    foods: [
      {
        name: "In-N-Out Burger",
        type: "Burgers · Fast food",
        price: "$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
      },
      {
        name: "Grand Central Market",
        type: "Food hall · Many stalls",
        price: "$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/2813133/pexels-photo-2813133.jpeg"
      },
      {
        name: "Bestia",
        type: "Italian · Popular",
        price: "$$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
      }
    ]
  },
  {
    id: 3,
    name: "Grand Canyon, Arizona",
    type: "nature",
    avgFlightCost: 320,
    avgHotelPerNight: 100,
    dailyFoodCost: 50,
    bestFor: ["nature", "adventure", "roadtrip"],
    short: "Epic canyon views, hiking trails and photo spots.",
    image: "https://images.pexels.com/photos/532690/pexels-photo-532690.jpeg",
    hotels: [
      {
        name: "Yavapai Lodge",
        type: "Inside the park",
        price: "$140–190 / night",
        rating: 4.2,
        image: "https://images.pexels.com/photos/97083/pexels-photo-97083.jpeg"
      },
      {
        name: "Bright Angel Lodge",
        type: "Historic · Budget",
        price: "$120–160 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"
      },
      {
        name: "El Tovar Hotel",
        type: "Iconic lodge",
        price: "$300+ / night",
        rating: 4.6,
        image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
      }
    ],
    foods: [
      {
        name: "Arizona Steakhouse",
        type: "Steak · Canyon views",
        price: "$$",
        rating: 4.3,
        image: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg"
      },
      {
        name: "Plaza Bonita",
        type: "Mexican · Tusayan",
        price: "$$",
        rating: 4.1,
        image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
      },
      {
        name: "Maswik Food Court",
        type: "Quick bites · Park",
        price: "$",
        rating: 4.0,
        image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
      }
    ]
  },
  {
    id: 4,
    name: "Honolulu, Hawaii",
    type: "nature",
    avgFlightCost: 700,
    avgHotelPerNight: 220,
    dailyFoodCost: 85,
    bestFor: ["beach", "relax", "nature"],
    short: "Tropical beaches, hiking and island culture.",
    image: "https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg",
    hotels: [
      {
        name: "Waikiki Boutique Hostel",
        type: "Budget",
        price: "$80–120 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg"
      },
      {
        name: "Hilton Hawaiian Village",
        type: "Family mid-range",
        price: "$230–320 / night",
        rating: 4.3,
        image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg"
      },
      {
        name: "Moana Surfrider",
        type: "Historic luxury",
        price: "$350+ / night",
        rating: 4.5,
        image: "https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg"
      }
    ],
    foods: [
      {
        name: "Marukame Udon",
        type: "Udon · Cheap & popular",
        price: "$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg"
      },
      {
        name: "Rainbow Drive-In",
        type: "Plate lunch",
        price: "$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
      },
      {
        name: "Duke's Waikiki",
        type: "Beachfront",
        price: "$$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/750073/pexels-photo-750073.jpeg"
      }
    ]
  },
  {
    id: 5,
    name: "San Francisco, California",
    type: "city",
    avgFlightCost: 460,
    avgHotelPerNight: 210,
    dailyFoodCost: 80,
    bestFor: ["city", "nightlife", "roadtrip"],
    short: "Golden Gate Bridge, cable cars, tech vibes and cool neighborhoods.",
    image: "https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg",
    hotels: [
      {
        name: "HI SF Downtown",
        type: "Budget",
        price: "$70–120 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
      },
      {
        name: "Hotel Zephyr",
        type: "Mid-range",
        price: "$200–280 / night",
        rating: 4.3,
        image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg"
      },
      {
        name: "Fairmont San Francisco",
        type: "Luxury",
        price: "$450+ / night",
        rating: 4.6,
        image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg"
      }
    ],
    foods: [
      {
        name: "The Ferry Building",
        type: "Food hall",
        price: "$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
      },
      {
        name: "Tartine Bakery",
        type: "Bakery",
        price: "$$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
      },
      {
        name: "House of Prime Rib",
        type: "Steakhouse",
        price: "$$$",
        rating: 4.8,
        image: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg"
      }
    ]
  },
  {
    id: 6,
    name: "Las Vegas, Nevada",
    type: "city",
    avgFlightCost: 300,
    avgHotelPerNight: 140,
    dailyFoodCost: 70,
    bestFor: ["city", "nightlife", "shopping"],
    short: "The Strip, shows, nightlife and nearby Grand Canyon day trips.",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/01/00/2b/the-strip.jpg?w=600&h=400&s=1",
    hotels: [
      {
        name: "Excalibur Hotel",
        type: "Budget",
        price: "$60–120 / night",
        rating: 4.1,
        image: "https://images.pexels.com/photos/2869215/pexels-photo-2869215.jpeg"
      },
      {
        name: "The LINQ Hotel",
        type: "Mid-range",
        price: "$120–220 / night",
        rating: 4.2,
        image: "https://images.pexels.com/photos/261187/pexels-photo-261187.jpeg"
      },
      {
        name: "Bellagio",
        type: "Luxury",
        price: "$350+ / night",
        rating: 4.6,
        image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg"
      }
    ],
    foods: [
      {
        name: "Bacchanal Buffet",
        type: "Buffet",
        price: "$$$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg"
      },
      {
        name: "Shake Shack",
        type: "Burgers",
        price: "$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
      },
      {
        name: "Lotus of Siam",
        type: "Thai",
        price: "$$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/327158/pexels-photo-327158.jpeg"
      }
    ]
  },
  {
    id: 7,
    name: "Miami, Florida",
    type: "city",
    avgFlightCost: 420,
    avgHotelPerNight: 200,
    dailyFoodCost: 85,
    bestFor: ["beach", "nightlife", "relax"],
    short: "South Beach, nightlife, Cuban food and colorful streets.",
    image: "https://images.pexels.com/photos/4215116/pexels-photo-4215116.jpeg",
    hotels: [
      {
        name: "Freehand Miami",
        type: "Budget",
        price: "$90–150 / night",
        rating: 4.3,
        image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
      },
      {
        name: "Kimpton Surfcomber",
        type: "Mid-range",
        price: "$220–320 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg"
      },
      {
        name: "Fontainebleau",
        type: "Luxury",
        price: "$450+ / night",
        rating: 4.5,
        image: "https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg"
      }
    ],
    foods: [
      {
        name: "Versailles Restaurant",
        type: "Cuban",
        price: "$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg"
      },
      {
        name: "Joe's Stone Crab",
        type: "Seafood",
        price: "$$$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/4106483/pexels-photo-4106483.jpeg"
      },
      {
        name: "La Sandwicherie",
        type: "Sandwiches",
        price: "$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg"
      }
    ]
  },
  {
    id: 8,
    name: "Orlando, Florida",
    type: "city",
    avgFlightCost: 380,
    avgHotelPerNight: 160,
    dailyFoodCost: 70,
    bestFor: ["family", "city", "shopping"],
    short: "Theme parks, family fun, shopping outlets and shows.",
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/09/e0/eb/universal-s-islands-of.jpg?w=600&h=600&s=1",
    hotels: [
      {
        name: "Rosen Inn",
        type: "Budget",
        price: "$80–130 / night",
        rating: 4.2,
        image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg"
      },
      {
        name: "Cabana Bay Resort",
        type: "Mid-range",
        price: "$150–240 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg"
      },
      {
        name: "Four Seasons Orlando",
        type: "Luxury",
        price: "$600+ / night",
        rating: 4.8,
        image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
      }
    ],
    foods: [
      {
        name: "The Cheesecake Factory",
        type: "American",
        price: "$$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/2813133/pexels-photo-2813133.jpeg"
      },
      {
        name: "Shake Shack",
        type: "Burgers",
        price: "$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
      },
      {
        name: "Se7en Bites",
        type: "Bakery",
        price: "$$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/357573/pexels-photo-357573.jpeg"
      }
    ]
  },
  {
    id: 9,
    name: "Chicago, Illinois",
    type: "city",
    avgFlightCost: 430,
    avgHotelPerNight: 160,
    dailyFoodCost: 75,
    bestFor: ["city", "nightlife", "shopping"],
    short: "Skyscrapers, Lake Michigan, museums and deep-dish pizza.",
    image: "https://images.pexels.com/photos/356830/pexels-photo-356830.jpeg",
    hotels: [
      {
        name: "Freehand Chicago",
        type: "Budget / Trendy",
        price: "$90–150 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
      },
      {
        name: "Hyatt Regency Chicago",
        type: "Mid-range",
        price: "$170–240 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg"
      },
      {
        name: "The Langham Chicago",
        type: "Luxury",
        price: "$350+ / night",
        rating: 4.8,
        image: "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg"
      }
    ],
    foods: [
      {
        name: "Giordano's",
        type: "Deep-dish pizza",
        price: "$$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
      },
      {
        name: "Portillo's",
        type: "Fast casual",
        price: "$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/327158/pexels-photo-327158.jpeg"
      },
      {
        name: "Lou Malnati's",
        type: "Pizza",
        price: "$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
      }
    ]
  },
  {
    id: 10,
    name: "Washington, D.C.",
    type: "city",
    avgFlightCost: 400,
    avgHotelPerNight: 180,
    dailyFoodCost: 75,
    bestFor: ["city", "history"],
    short: "Monuments, museums and the National Mall.",
    image:
      "https://www.americanholidays.com/wp-content/uploads/2025/01/Washington-DC-Banner-1-1.png",
    hotels: [
      {
        name: "HI Washington DC Hostel",
        type: "Budget",
        price: "$70–120 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/97083/pexels-photo-97083.jpeg"
      },
      {
        name: "Hyatt Place DC",
        type: "Mid-range",
        price: "$160–230 / night",
        rating: 4.4,
        image: "https://images.pexels.com/photos/261187/pexels-photo-261187.jpeg"
      },
      {
        name: "Willard InterContinental",
        type: "Luxury",
        price: "$350+ / night",
        rating: 4.7,
        image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg"
      }
    ],
    foods: [
      {
        name: "&pizza",
        type: "Custom pizza",
        price: "$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
      },
      {
        name: "Ben's Chili Bowl",
        type: "Local favorite",
        price: "$",
        rating: 4.4,
        image: "https://images.pexels.com/photos/327158/pexels-photo-327158.jpeg"
      },
      {
        name: "Founding Farmers",
        type: "American",
        price: "$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/2813133/pexels-photo-2813133.jpeg"
      }
    ]
  },
  {
    id: 11,
    name: "Seattle, Washington",
    type: "city",
    avgFlightCost: 460,
    avgHotelPerNight: 190,
    dailyFoodCost: 80,
    bestFor: ["city", "nature"],
    short: "Space Needle, Pike Place Market and nearby mountains.",
    image: "https://images.pexels.com/photos/373912/pexels-photo-373912.jpeg",
    hotels: [
      {
        name: "Green Tortoise Hostel",
        type: "Budget",
        price: "$80–130 / night",
        rating: 4.5,
        image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg"
      },
      {
        name: "Staypineapple at The Maxwell",
        type: "Mid-range",
        price: "$180–250 / night",
        rating: 4.6,
        image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
      },
      {
        name: "Four Seasons Seattle",
        type: "Luxury",
        price: "$450+ / night",
        rating: 4.8,
        image: "https://images.pexels.com/photos/261187/pexels-photo-261187.jpeg"
      }
    ],
    foods: [
      {
        name: "Pike Place Market",
        type: "Food hall · Many stalls",
        price: "$$",
        rating: 4.7,
        image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
      },
      {
        name: "Serious Pie",
        type: "Pizza",
        price: "$$",
        rating: 4.5,
        image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
      },
      {
        name: "Starbucks Reserve Roastery",
        type: "Coffee",
        price: "$$",
        rating: 4.6,
        image: "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg"
      }
    ]
  },
  {
    id: 12,
    name: "Yellowstone National Park",
    type: "nature",
    avgFlightCost: 450,
    avgHotelPerNight: 150,
    dailyFoodCost: 65,
    bestFor: ["nature", "adventure", "roadtrip"],
    short: "Geysers, wildlife, hot springs and scenic drives.",
    image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
    hotels: [
      {
        name: "Old Faithful Lodge Cabins",
        type: "Rustic",
        price: "$130–190 / night",
        rating: 4.3,
        image: "https://images.pexels.com/photos/97083/pexels-photo-97083.jpeg"
      },
      {
        name: "Canyon Lodge",
        type: "Inside the park",
        price: "$180–240 / night",
        rating: 4.2,
        image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"
      },
      {
        name: "West Yellowstone Hotels",
        type: "Nearby town",
        price: "$150–220 / night",
        rating: 4.1,
        image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"
      }
    ],
    foods: [
      {
        name: "Canyon Eatery",
        type: "Casual · Park",
        price: "$$",
        rating: 4.0,
        image: "https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg"
      },
      {
        name: "Local diners in West Yellowstone",
        type: "American",
        price: "$$",
        rating: 4.1,
        image: "https://images.pexels.com/photos/327158/pexels-photo-327158.jpeg"
      },
      {
        name: "Picnic options",
        type: "Grocery / packed food",
        price: "$",
        rating: 4.2,
        image: "https://images.pexels.com/photos/2813133/pexels-photo-2813133.jpeg"
      }
    ]
  }
];

// =====================================
// AUTH & LOCAL STATE
// =====================================
let authToken = null;
let currentUser = null;

// Saved trips per user (renderSavedTrips expects items like: {id, days, totalCost})
let savedTripsLocal = [];

// user added reviews: { [destId]: [ {name, days, rating, text} ] }
let userReviews = {};

// custom plans: { "destId-days": [ "text for day1", ... ] }
let customPlans = {};

// compare trips: array of {id, days, totalCost}
let compareTrips = [];

// multi-city data: array of {id, name, days, totalCost}
let multiCityTrips = [];

// remember last search context
let lastSearchContext = {
  days: null,
  style: "any",
  season: "any"
};

// did the user already run Find Trips at least once?
let hasSearchRun = false;

// internal flag: was this search triggered by filter/sort dropdowns?
let quickFilterSort = false;

// =====================================
// HELPERS
// =====================================
function estimateTripCost(dest, days) {
  const hotelCost = dest.avgHotelPerNight * (days - 1);
  const foodCost = dest.dailyFoodCost * days;
  const total = dest.avgFlightCost + hotelCost + foodCost;
  return Math.round(total);
}

function generateItinerary(dest, days) {
  const cityActivities = [
    "Arrive, explore downtown and try local food.",
    "Visit the main landmarks and museums.",
    "Shopping and explore a different neighbourhood.",
    "Nightlife or evening walk at a popular area.",
    "Relax at a park or waterfront, sunset photos.",
    "Try a famous local restaurant or café tour.",
    "Day trip to a nearby town / attraction.",
    "Free day for your favourite spots and souvenirs.",
    "Mix of sightseeing + relaxing (your choice).",
    "Last-minute shopping and departure."
  ];

  const natureActivities = [
    "Arrive, check viewpoints and take photos.",
    "Easy hike or nature walk to a viewpoint.",
    "Sunrise or sunset at a scenic spot.",
    "Picnic or relaxed day near your stay.",
    "Guided tour or small adventure activity.",
    "Explore a different trail or waterfall.",
    "Scenic drive to lookout points.",
    "Free day to repeat your favourite places.",
    "Slow day – lakeside or riverside relax.",
    "Pack up, last short walk and departure."
  ];

  const base = dest.type === "nature" ? natureActivities : cityActivities;
  const plan = [];
  const maxDays = Math.min(days, 10);

  for (let i = 1; i <= maxDays; i++) {
    plan.push({
      day: i,
      text: base[i - 1] || base[base.length - 1]
    });
  }

  return plan;
}

function showToast(message, type = "info") {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";

  if (type === "success") {
    toast.style.background = "linear-gradient(135deg, #22c55e, #16a34a)";
  } else if (type === "warning") {
    toast.style.background = "linear-gradient(135deg, #f97316, #ea580c)";
  } else {
    toast.style.background = "linear-gradient(135deg, #2563eb, #4f46e5)";
  }

  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 200);
  }, 2300);
}

// ---------- localStorage helpers (reviews/plans only) ----------
function loadUserReviews() {
  try {
    const raw = localStorage.getItem("userReviews");
    userReviews = raw ? JSON.parse(raw) : {};
  } catch {
    userReviews = {};
  }
}

function saveUserReviews() {
  localStorage.setItem("userReviews", JSON.stringify(userReviews));
}

function loadCustomPlans() {
  try {
    const raw = localStorage.getItem("customPlans");
    customPlans = raw ? JSON.parse(raw) : {};
  } catch {
    customPlans = {};
  }
}

function saveCustomPlans() {
  localStorage.setItem("customPlans", JSON.stringify(customPlans));
}
async function loadSavedTripsFromDB() {
  if (!authToken || !currentUser) {
    savedTripsLocal = [];
    return;
  }

  const res = await fetch(`${API_BASE}/saved-trips`, {
    headers: { Authorization: `Bearer ${authToken}` }
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to load saved trips");

  const rows = Array.isArray(data) ? data : (data.savedTrips || []);

  savedTripsLocal = rows
    .map((row) => {
      const destinationName = row.destination || row.name || row.destination_name;
      const daysVal = Number(row.days);
      const totalVal = Number(row.total_cost ?? row.totalCost ?? row.total);

      const destObj = destinations.find((d) => d.name === destinationName);
      if (!destObj) return null;

      return {
        dbId: row.id,               // ✅ IMPORTANT (MySQL row id)
        id: destObj.id,             // destination id (for UI)
        days: daysVal,
        totalCost: totalVal,
        destination: destinationName,
        createdAt: row.created_at || row.createdAt || null
      };
    })
    .filter(Boolean);
}


// ---------- visa tips ----------
function updateVisaTips() {
  const visaSelect = document.getElementById("visaInput");
  const countryInput = document.getElementById("countryInput");
  const textEl = document.getElementById("visaTipsText");
  if (!visaSelect || !countryInput || !textEl) return;

  const visa = visaSelect.value;
  const country = (countryInput.value || "").trim() || "your country";

  if (visa === "have") {
    textEl.textContent = `You selected that you already have a valid USA visa from ${country}. Great! Focus on picking dates, flights and hotels. Remember to check your visa expiry date and keep at least 6 months validity on your passport.`;
  } else {
    textEl.textContent = `You still need to apply for a USA visa from ${country}. Start early (1–2 months before travel if possible), gather documents, and do not book non-refundable tickets until your visa is approved. This planner only helps with trip ideas, not with visa approval.`;
  }
}

// ---------- season tip ----------
function getSeasonTip(dest, season) {
  if (!season || season === "any") {
    return `Tip: Check weather and local events for ${dest.name} before you book.`;
  }
  if (season === "winter") {
    return `Winter tip: Expect colder weather in many US cities. For ${dest.name}, pack warm clothes and check for snow or road closures.`;
  }
  if (season === "summer") {
    return `Summer tip: ${dest.name} can be busy and warm. Book hotels early and stay hydrated while sightseeing.`;
  }
  if (season === "spring") {
    return `Spring tip: ${dest.name} is usually pleasant in spring – good time for walks and outdoor sights.`;
  }
  if (season === "autumn") {
    return `Autumn tip: ${dest.name} often has comfortable temperatures and fewer crowds than summer.`;
  }
  return `Tip: Check weather and local events for ${dest.name} before you book.`;
}

// =====================================
// AUTH UI
// =====================================
function updateAuthUI() {
  const statusEl = document.getElementById("authStatus");
  const logoutBtn = document.getElementById("logoutBtn");
  const accountBody = document.getElementById("accountBody");

  if (statusEl && logoutBtn && accountBody) {
    if (authToken && currentUser) {
      statusEl.textContent = `Logged in as ${currentUser.name || currentUser.email}`;
      logoutBtn.classList.remove("hidden");
      accountBody.classList.add("collapsed");
    } else {
      statusEl.textContent = "Not logged in.";
      logoutBtn.classList.add("hidden");
      accountBody.classList.remove("collapsed");
    }
  }

  // Bottom summary (if enabled in HTML)
  const bottomStatus = document.getElementById("accountSummaryStatus");
  const bottomLogoutBtn = document.getElementById("accountSummaryLogoutBtn");

  if (bottomStatus) {
    if (authToken && currentUser) {
      bottomStatus.textContent = `Logged in as ${currentUser.name || currentUser.email}`;
      if (bottomLogoutBtn) bottomLogoutBtn.classList.remove("hidden");
    } else {
      bottomStatus.textContent =
        "Not logged in. You can still plan trips, but saving & reviews need an account.";
      if (bottomLogoutBtn) bottomLogoutBtn.classList.add("hidden");
    }
  }
}

// =====================================
// ITINERARY RENDER
// =====================================
function renderItinerary(dest, days, context = {}) {
  const section = document.getElementById("itinerarySection");
  const titleEl = document.getElementById("itineraryTitle");
  const summaryEl = document.getElementById("itinerarySummary");
  const contentEl = document.getElementById("itineraryContent");

  if (!section || !titleEl || !summaryEl || !contentEl) return;

  const { season = "any", style = "any" } = context;

  const totalCost = estimateTripCost(dest, days);
  const perDay = Math.round(totalCost / days);

  titleEl.textContent = `Itinerary for ${dest.name} (${days} day${days > 1 ? "s" : ""})`;

  summaryEl.innerHTML = `
    <div class="summary-item">
      <span class="summary-label">Trip length</span>
      <span class="summary-value">${days} day${days > 1 ? "s" : ""}</span>
    </div>
    <div class="summary-item">
      <span class="summary-label">Estimated budget</span>
      <span class="summary-value">$${totalCost}
        <span class="summary-sub">(≈ $${perDay}/day)</span>
      </span>
    </div>
    <div class="summary-item">
      <span class="summary-label">Best for</span>
      <span class="summary-value">${
        dest.bestFor && dest.bestFor.length ? dest.bestFor.join(", ") : dest.type
      }</span>
    </div>
    <div class="summary-item">
      <span class="summary-label">Estimate note</span>
      <span class="summary-value">
        Using estimate: Flight $${dest.avgFlightCost},
        Hotel ~$${dest.avgHotelPerNight}/night,
        Food ~$${dest.dailyFoodCost}/day.
      </span>
    </div>
  `;

  contentEl.innerHTML = "";

  const tip = document.createElement("p");
  tip.className = "section-subtitle";
  tip.textContent = getSeasonTip(dest, season);
  contentEl.appendChild(tip);

  // MAP
  const mapBlock = document.createElement("div");
  mapBlock.className = "itinerary-block";
  mapBlock.innerHTML = `
    <h3 class="itinerary-subtitle">🗺️ Map</h3>
    <p class="section-subtitle">
      This is an approximate location for <strong>${dest.name}</strong>.
    </p>
    <div class="map-wrapper">
      <iframe
        src="https://www.google.com/maps?q=${encodeURIComponent(dest.name)}&output=embed"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>
  `;
  contentEl.appendChild(mapBlock);

  // HOTELS
  if (Array.isArray(dest.hotels) && dest.hotels.length > 0) {
    const block = document.createElement("div");
    block.className = "itinerary-block";
    block.innerHTML = `<h3 class="itinerary-subtitle">🏨 Recommended Hotels</h3>`;

    const grid = document.createElement("div");
    grid.className = "itinerary-card-grid";

    dest.hotels.forEach((hotel) => {
      const card = document.createElement("div");
      card.className = "itinerary-card";
      card.innerHTML = `
        <div class="itinerary-card-image">
          <img src="${hotel.image}" alt="${hotel.name}">
        </div>
        <div class="itinerary-card-body">
          <h4>${hotel.name}</h4>
          <p class="itinerary-card-tag">${hotel.type}</p>
          <p class="itinerary-card-meta">
            ⭐ ${hotel.rating.toFixed(1)} · ${hotel.price}
          </p>
        </div>
      `;
      grid.appendChild(card);
    });

    block.appendChild(grid);
    contentEl.appendChild(block);
  }

  // FOOD
  if (Array.isArray(dest.foods) && dest.foods.length > 0) {
    const block = document.createElement("div");
    block.className = "itinerary-block";
    block.innerHTML = `<h3 class="itinerary-subtitle">🍽️ Food &amp; Restaurants</h3>`;

    const grid = document.createElement("div");
    grid.className = "itinerary-card-grid";

    dest.foods.forEach((food) => {
      const card = document.createElement("div");
      card.className = "itinerary-card";
      card.innerHTML = `
        <div class="itinerary-card-image">
          <img src="${food.image}" alt="${food.name}">
        </div>
        <div class="itinerary-card-body">
          <h4>${food.name}</h4>
          <p class="itinerary-card-tag">${food.type}</p>
          <p class="itinerary-card-meta">
            ⭐ ${food.rating.toFixed(1)} · ${food.price}
          </p>
        </div>
      `;
      grid.appendChild(card);
    });

    block.appendChild(grid);
    contentEl.appendChild(block);
  }

  // DAY-BY-DAY PLAN
  const planIntro = document.createElement("p");
  planIntro.className = "section-subtitle";
  planIntro.textContent =
    "Here is a suggested plan. You can click the text for each day and edit it however you like.";
  contentEl.appendChild(planIntro);

  const basePlan = generateItinerary(dest, days);
  const maxDays = basePlan.length;
  const planKey = `${dest.id}-${days}`;
  const savedTexts = customPlans[planKey] || [];

  basePlan.forEach((item, index) => {
    const customText =
      savedTexts[index] && savedTexts[index].trim().length
        ? savedTexts[index]
        : item.text;

    const div = document.createElement("div");
    div.className = "itinerary-day";
    div.innerHTML = `
      <strong>Day ${item.day}</strong>
      <span class="itinerary-edit" contenteditable="true">${customText}</span>
    `;
    contentEl.appendChild(div);
  });

  const editableEls = contentEl.querySelectorAll(".itinerary-edit");
  editableEls.forEach((el, index) => {
    el.addEventListener("blur", () => {
      const key = `${dest.id}-${days}`;
      const arr =
        customPlans[key] && Array.isArray(customPlans[key])
          ? customPlans[key]
          : new Array(maxDays).fill("");

      arr[index] = el.textContent.trim();
      customPlans[key] = arr;
      saveCustomPlans();
      showToast(`Updated Day ${index + 1} plan`, "success");
    });
  });

  const note = document.createElement("p");
  note.className = "itinerary-note";
  note.textContent =
    "Hotels, restaurants and budget are example data. In a real app these would come from live APIs.";
  contentEl.appendChild(note);

  // REVIEWS + ADD REVIEW
  const reviewsBlock = document.createElement("div");
  reviewsBlock.className = "reviews-block";
  reviewsBlock.innerHTML = `
    <div class="reviews-header">
      <div>
        <h3 class="reviews-title">Traveller Reviews</h3>
        <p class="reviews-subtitle">
          See what other travellers say after using this planner.
        </p>
      </div>
      <div class="reviews-badge">
        <span class="reviews-score">4.8</span>
        <span class="reviews-stars">★★★★★</span>
        <span class="reviews-small">Average rating</span>
      </div>
    </div>
  `;

  const grid = document.createElement("div");
  grid.className = "reviews-grid";

  const sampleReviews = [
    {
      name: "Arjun",
      days: 5,
      rating: 4.8,
      text: `Very easy to plan my ${dest.name} trip. The daily schedule made it simple to follow.`
    },
    {
      name: "Sofia",
      days: 7,
      rating: 4.7,
      text: "Loved the hotel + food suggestions. Budget estimate was close to real spending."
    },
    {
      name: "Rahul & Meera",
      days: 8,
      rating: 4.9,
      text: "Perfect for first-time USA travellers. We just picked a trip and followed the itinerary."
    }
  ];

  function makeReviewCard(r, highlight = false) {
    const card = document.createElement("div");
    card.className = "review-card";
    if (highlight) card.classList.add("review-card-user");
    card.innerHTML = `
      <div class="review-header">
        <span class="review-name">${r.name}</span>
        <span class="review-rating">⭐ ${r.rating.toFixed(1)}</span>
      </div>
      <p class="review-meta">${r.days} day trip · ${dest.name}</p>
      <p class="review-text">${r.text}</p>
    `;
    return card;
  }

  sampleReviews.forEach((r) => grid.appendChild(makeReviewCard(r)));

  const userList = userReviews[dest.id] || [];
  userList.forEach((r) => {
    grid.appendChild(makeReviewCard(r, true));
  });

  reviewsBlock.appendChild(grid);

  const formWrapper = document.createElement("div");
  formWrapper.className = "review-form-wrapper";
  formWrapper.innerHTML = `
    <h4 class="review-form-title">Add your review</h4>
    <p class="review-form-subtitle">
      Share your experience for this plan. (Saved only on this browser.)
    </p>
    <form class="review-form">
      <div class="review-form-row">
        <div class="review-field">
          <label>Your name</label>
          <input type="text" name="name" placeholder="Your name" />
        </div>
        <div class="review-field">
          <label>Trip length (days)</label>
          <input type="number" name="days" min="1" max="30" value="${days}" />
        </div>
        <div class="review-field">
          <label>Rating</label>
          <select name="rating">
            <option value="5">5 – Excellent</option>
            <option value="4.5">4.5</option>
            <option value="4">4 – Good</option>
            <option value="3.5">3.5</option>
            <option value="3">3 – Ok</option>
          </select>
        </div>
      </div>
      <div class="review-field">
        <label>Your comments</label>
        <textarea name="text" rows="3" placeholder="What did you like or not like?"></textarea>
      </div>
      <button type="submit" class="btn-primary review-submit-btn">Post Review</button>
    </form>
  `;
  reviewsBlock.appendChild(formWrapper);

  const addForm = formWrapper.querySelector(".review-form");
  const nameInput = addForm.querySelector('input[name="name"]');
  if (currentUser && currentUser.name) nameInput.value = currentUser.name;

  addForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!authToken || !currentUser) {
      showToast("Please login to add a review.", "warning");
      return;
    }

    const name = nameInput.value.trim() || currentUser.name || "You";
    const daysVal = Number(addForm.elements["days"].value) || days;
    const ratingVal = Number(addForm.elements["rating"].value) || 5;
    const text = addForm.elements["text"].value.trim();

    if (!text) {
      showToast("Please enter some review text.", "warning");
      return;
    }

    const newReview = { name, days: daysVal, rating: ratingVal, text };

    if (!userReviews[dest.id]) userReviews[dest.id] = [];
    userReviews[dest.id].push(newReview);
    saveUserReviews();

    grid.appendChild(makeReviewCard(newReview, true));
    addForm.reset();
    addForm.elements["days"].value = days;
    showToast("Review added.", "success");
  });

  contentEl.appendChild(reviewsBlock);

  section.dataset.currentId = dest.id;
  section.dataset.currentDays = days;

  section.classList.remove("hidden");
  section.scrollIntoView({ behavior: "smooth" });
}

// =====================================
// RENDER SAVED TRIPS
// =====================================
function renderSavedTrips() {
  const container = document.getElementById("savedTrips");
  const hint = document.getElementById("savedHint");
  if (!container || !hint) return;

  // If not logged in
  if (!authToken || !currentUser) {
    container.innerHTML = "";
    if (!savedTripsLocal || savedTripsLocal.length === 0) {
      hint.textContent =
        'You haven\'t saved any trips yet. Login and click "Save Trip" on a suggestion.';
    } else {
      hint.textContent = "Login to view your saved trips.";
    }
    return;
  }

  // If logged in but no saved trips
  if (!savedTripsLocal || savedTripsLocal.length === 0) {
    container.innerHTML = "";
    hint.textContent =
      'You haven\'t saved any trips yet. Click "Save Trip" on a suggestion.';
    return;
  }

  hint.textContent = "Your saved trips:";
  container.innerHTML = "";

  savedTripsLocal.forEach((trip, index) => {
    // trip.id = destination id (UI), trip.dbId = MySQL row id
    const dest = destinations.find((d) => d.id === trip.id);
    if (!dest) return;

    const days = Number(trip.days) || 1;
    const totalCost = Number(trip.totalCost) || estimateTripCost(dest, days);
    const perDay = Math.round(totalCost / days);

    const flightCost = dest.avgFlightCost;
    const hotelCost = dest.avgHotelPerNight * (days - 1);
    const foodCost = dest.dailyFoodCost * days;
    const total = flightCost + hotelCost + foodCost || 1;

    const flightPct = Math.round((flightCost / total) * 100);
    const hotelPct = Math.round((hotelCost / total) * 100);
    const foodPct = 100 - flightPct - hotelPct;

    const card = document.createElement("div");
    card.className = "trip-card saved-card";
    card.style.animationDelay = `${index * 0.06}s`;

    card.innerHTML = `
      <div class="trip-image">
        <img src="${dest.image}" alt="${dest.name}">
      </div>
      <div class="trip-header-row">
        <div class="trip-title">${dest.name}</div>
        <div class="trip-tag">${dest.type.toUpperCase()}</div>
      </div>
      <p class="trip-meta">${dest.short}</p>
      <p class="trip-meta">
        Est. flight: $${dest.avgFlightCost} • Hotel/night: $${dest.avgHotelPerNight} • Food/day: $${dest.dailyFoodCost}
      </p>
      <div class="cost-bar">
        <div class="cost-segment flight" style="width:${flightPct}%"></div>
        <div class="cost-segment hotel" style="width:${hotelPct}%"></div>
        <div class="cost-segment food" style="width:${foodPct}%"></div>
      </div>
      <div class="cost-labels">
        <span>✈️ ${flightPct}%</span>
        <span>🏨 ${hotelPct}%</span>
        <span>🍔 ${foodPct}%</span>
      </div>
      <p class="trip-cost">
        Saved plan: $${totalCost} • ${days} day${days > 1 ? "s" : ""}
        <span class="trip-cost-sub">(≈ $${perDay}/day)</span>
      </p>
      <div class="trip-actions">
        <button class="view-btn" data-id="${dest.id}" data-days="${days}">
          View Itinerary
        </button>
        <button class="remove-btn" data-db-id="${trip.dbId}">
          Remove
        </button>
      </div>
    `;

    container.appendChild(card);
  });

  // ✅ View itinerary handler
  container.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const days = Number(btn.dataset.days);
      const dest = destinations.find((d) => d.id === id);
      if (!dest) return;
      renderItinerary(dest, days, { season: "any", style: "any" });
    });
  });

  // ✅ Remove handler (DELETE from MySQL via backend)
  container.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!authToken) {
        showToast("Login required.", "warning");
        return;
      }

      const dbId = Number(btn.dataset.dbId);
      if (!dbId) {
        showToast("Missing saved trip id (dbId).", "warning");
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/saved-trips/${dbId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${authToken}` }
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || "Failed to remove trip");

        showToast("Removed from database ✅", "success");

        await loadSavedTripsFromDB();
        renderSavedTrips();
      } catch (err) {
        console.error(err);
        showToast(err.message || "Server error removing trip", "warning");
      }
    });
  });
}

// =====================================
// COMPARE RENDER
// =====================================
function renderComparePanel() {
  const section = document.getElementById("compareSection");
  const container = document.getElementById("compareContainer");
  if (!section || !container) return;

  if (compareTrips.length === 0) {
    section.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  section.classList.remove("hidden");
  container.innerHTML = "";

  compareTrips.forEach((item) => {
    const dest = destinations.find((d) => d.id === item.id);
    if (!dest) return;

    const card = document.createElement("div");
    card.className = "compare-card";
    card.innerHTML = `
      <h4>${dest.name}</h4>
      <p class="compare-line"><strong>Type:</strong> ${dest.type}</p>
      <p class="compare-line"><strong>Days:</strong> ${item.days}</p>
      <p class="compare-line"><strong>Estimated total:</strong> $${item.totalCost}</p>
      <p class="compare-line"><strong>Flight:</strong> $${dest.avgFlightCost}</p>
      <p class="compare-line"><strong>Hotel/night:</strong> $${dest.avgHotelPerNight}</p>
      <p class="compare-line"><strong>Food/day:</strong> $${dest.dailyFoodCost}</p>
    `;
    container.appendChild(card);
  });
}

// =====================================
// MULTI CITY RENDER
// =====================================
function renderMultiCity() {
  const section = document.getElementById("multiCitySection");
  const list = document.getElementById("multiCityList");
  const summary = document.getElementById("multiCitySummary");
  if (!section || !list || !summary) return;

  if (multiCityTrips.length === 0) {
    section.classList.add("hidden");
    list.innerHTML = "";
    summary.textContent = "";
    return;
  }

  section.classList.remove("hidden");
  list.innerHTML = "";

  let totalDays = 0;
  let totalBudget = 0;

  multiCityTrips.forEach((t, index) => {
    totalDays += t.days;
    totalBudget += t.totalCost;

    const dest = destinations.find((d) => d.id === t.id);
    const name = dest ? dest.name : t.name;

    const item = document.createElement("div");
    item.className = "multi-item";
    item.innerHTML = `
      <strong>${index + 1}. ${name}</strong> – ${t.days} day${
      t.days > 1 ? "s" : ""
    }, approx $${t.totalCost}
    `;
    list.appendChild(item);
  });

  const perDay = Math.round(totalBudget / Math.max(totalDays, 1));
  summary.textContent = `Total: ${totalDays} day${
    totalDays > 1 ? "s" : ""
  } across ${multiCityTrips.length} cities, approx budget $${totalBudget} (≈ $${perDay}/day).`;
}

// =====================================
// MAIN APP LOGIC
// =====================================
document.addEventListener("DOMContentLoaded", async () => {
  const tripForm = document.getElementById("tripForm");
  const budgetInput = document.getElementById("budgetInput");
  const daysInput = document.getElementById("daysInput");
  const styleInput = document.getElementById("styleInput");
  const visaInput = document.getElementById("visaInput");
  const seasonInput = document.getElementById("seasonInput");
  const countryInput = document.getElementById("countryInput");

  const resultsSection = document.getElementById("resultsSection");
  const resultsContainer = document.getElementById("results");
  const resultsHint = document.getElementById("resultsHint");
  const resultsLoader = document.getElementById("resultsLoader");

  const filterType = document.getElementById("filterType");
  const sortSelect = document.getElementById("sortSelect");
  const filterStatus = document.getElementById("filterStatus");
  const clearFilterBtn = document.getElementById("clearFilterBtn");

  const plannerSection = document.getElementById("plannerSection");
  const backToPlannerBtn = document.getElementById("backToPlannerBtn");

  const itinerarySection = document.getElementById("itinerarySection");
  const closeItineraryBtn = document.getElementById("closeItineraryBtn");
  const exportItineraryBtn = document.getElementById("exportItineraryBtn");
  const shareLinkBtn = document.getElementById("shareLinkBtn");
  const addToMultiBtn = document.getElementById("addToMultiBtn");

  const compareClearBtn = document.getElementById("clearCompareBtn");

  const multiCitySection = document.getElementById("multiCitySection");
  const savedSection = document.getElementById("savedSection");
  const backToSavedTripsBtn = document.getElementById("backToSavedTripsBtn");

  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");

  const accountSummaryLogoutBtn = document.getElementById(
    "accountSummaryLogoutBtn"
  );
  
  function updateFilterStatusText() {
    if (!filterStatus) return;

    let typeVal = filterType ? filterType.value : "all";
    let sortVal = sortSelect ? sortSelect.value : "price-asc";

    let typeLabel = "All types";
    if (typeVal === "city") typeLabel = "City trips only";
    else if (typeVal === "nature") typeLabel = "Nature trips only";
    else if (typeVal === "beach") typeLabel = "Beach trips only";
    else if (typeVal === "family") typeLabel = "Family-focused trips";
    else if (typeVal === "roadtrip") typeLabel = "Road trip style";

    let sortLabel = "Price low → high";
    if (sortVal === "price-desc") sortLabel = "Price high → low";
    else if (sortVal === "name-asc") sortLabel = "Name A → Z";
    else if (sortVal === "name-desc") sortLabel = "Name Z → A";

    filterStatus.textContent = `Filter: ${typeLabel} • Sort: ${sortLabel}`;
  }

  // LIVE FILTER/SORT
  if (filterType) {
    filterType.addEventListener("change", () => {
      if (!hasSearchRun) {
        updateFilterStatusText();
        return;
      }
      if (!tripForm) return;
      quickFilterSort = true;
      updateFilterStatusText();
      tripForm.requestSubmit();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      if (!hasSearchRun) {
        updateFilterStatusText();
        return;
      }
      if (!tripForm) return;
      quickFilterSort = true;
      updateFilterStatusText();
      tripForm.requestSubmit();
    });
  }

  if (clearFilterBtn) {
    clearFilterBtn.addEventListener("click", () => {
      if (!hasSearchRun) {
        showToast("Run Find Trips first.", "warning");
        return;
      }
      if (!filterType || !tripForm) return;
      filterType.value = "all";
      quickFilterSort = true;
      updateFilterStatusText();
      tripForm.requestSubmit();
      showToast("Filter cleared. Showing all trip types.", "info");
    });
  }

  updateFilterStatusText();

  // DO NOT auto-restore login on page load
  authToken = null;
  currentUser = null;
  updateAuthUI();

  // Local-only data
  loadUserReviews();
  loadCustomPlans();
  renderSavedTrips();
  renderMultiCity();

  

  if (visaInput) visaInput.addEventListener("change", updateVisaTips);
  if (countryInput) countryInput.addEventListener("blur", updateVisaTips);
  updateVisaTips();

  // AUTH: REGISTER
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("registerName").value.trim();
      const email = document.getElementById("registerEmail").value.trim();
      const password = document.getElementById("registerPassword").value.trim();

      if (!name || !email || !password) {
        showToast("Please fill in name, email and password.", "warning");
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Register failed");

        authToken = data.token;
        currentUser = data.user;

        localStorage.setItem("authToken", authToken);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        updateAuthUI();

        await loadSavedTripsFromDB();
        renderSavedTrips();

        showToast("Registered & logged in", "success");
      } catch (err) {
        console.error("Register error:", err);
        showToast(err.message || "Server error while registering", "warning");
      }
    });
  }

  // AUTH: LOGIN
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();

      if (!email || !password) {
        showToast("Please enter email and password.", "warning");
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Login failed");

        authToken = data.token;
        currentUser = data.user;

        localStorage.setItem("authToken", authToken);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        updateAuthUI();

        await loadSavedTripsFromDB();
        renderSavedTrips();

        showToast("Logged in successfully", "success");
      } catch (err) {
        console.error("Login error:", err);
        showToast(err.message || "Server error while logging in", "warning");
      }
    });
  }

  // LOGOUT
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      authToken = null;
      currentUser = null;

      localStorage.removeItem("authToken");
      localStorage.removeItem("currentUser");

      savedTripsLocal = [];
      renderSavedTrips();

      if (itinerarySection) itinerarySection.classList.add("hidden");
      if (multiCitySection) {
        multiCityTrips = [];
        renderMultiCity();
      }

      updateAuthUI();
      showToast("Logged out successfully", "info");
    });
  }

  if (accountSummaryLogoutBtn) {
    accountSummaryLogoutBtn.addEventListener("click", () => {
      if (logoutBtn) logoutBtn.click();
    });
  }

  // BACK BUTTONS
  if (backToPlannerBtn) {
    backToPlannerBtn.addEventListener("click", () => {
      resultsSection.classList.add("hidden");
      const compareSection = document.getElementById("compareSection");
      if (compareSection) compareSection.classList.add("hidden");
      plannerSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (closeItineraryBtn) {
    closeItineraryBtn.addEventListener("click", () => {
      if (itinerarySection) itinerarySection.classList.add("hidden");
      resultsSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (backToSavedTripsBtn) {
    backToSavedTripsBtn.addEventListener("click", () => {
      if (multiCitySection) multiCitySection.classList.add("hidden");
      if (resultsSection) resultsSection.classList.remove("hidden");

      if (savedSection) savedSection.scrollIntoView({ behavior: "smooth" });
      else resultsSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (compareClearBtn) {
    compareClearBtn.addEventListener("click", () => {
      compareTrips = [];
      renderComparePanel();
      showToast("Compare list cleared.", "info");
    });
  }

  // EXPORT / PRINT
  if (exportItineraryBtn) {
    exportItineraryBtn.addEventListener("click", () => {
      if (itinerarySection.classList.contains("hidden")) {
        showToast("Open an itinerary first.", "warning");
        return;
      }
      window.print();
    });
  }

  // SHARE LINK
  if (shareLinkBtn) {
    shareLinkBtn.addEventListener("click", async () => {
      const id = Number(itinerarySection.dataset.currentId);
      const days = Number(itinerarySection.dataset.currentDays);
      if (!id || !days) {
        showToast("Open an itinerary first.", "warning");
        return;
      }

      const url = `${window.location.origin}${window.location.pathname}#trip=${id}&days=${days}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast("Shareable link copied to clipboard.", "success");
      } catch {
        showToast("Link: " + url, "info");
      }
    });
  }

  // ADD TO MULTI CITY
  if (addToMultiBtn) {
    addToMultiBtn.addEventListener("click", () => {
      const id = Number(itinerarySection.dataset.currentId);
      const days = Number(itinerarySection.dataset.currentDays);
      if (!id || !days) {
        showToast("Open an itinerary first.", "warning");
        return;
      }

      const dest = destinations.find((d) => d.id === id);
      if (!dest) return;

      const totalCost = estimateTripCost(dest, days);
      multiCityTrips.push({ id, name: dest.name, days, totalCost });
      renderMultiCity();
      showToast("Added to multi-city plan.", "success");
    });
  }

  // TRIP PLANNER SUBMIT
  if (!tripForm) {
    console.error("No element with id='tripForm' – Find Trips cannot work.");
    return;
  }

  tripForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const budget = Number(budgetInput.value);
    const days = Number(daysInput.value);
    const style = styleInput.value;
    const season = seasonInput ? seasonInput.value : "any";

    if (!budget || !days || days <= 0) {
      showToast("Please enter a valid budget and number of days.", "warning");
      return;
    }

    const isQuick = quickFilterSort;
    quickFilterSort = false;

    lastSearchContext = { days, style, season };
    hasSearchRun = true;

    if (!isQuick && visaInput.value === "need") {
      showToast(
        "You selected 'Need to apply for USA visa'. Make sure your visa is approved before booking.",
        "warning"
      );
    }

    if (!isQuick && itinerarySection) itinerarySection.classList.add("hidden");

    resultsSection.classList.remove("hidden");

    if (!isQuick) {
      resultsContainer.innerHTML = "";
      resultsHint.textContent = "Finding the best trips for you…";
      resultsLoader.classList.remove("hidden");
    } else {
      resultsLoader.classList.add("hidden");
    }

    updateFilterStatusText();

    const base = destinations.map((dest) => ({
      ...dest,
      totalCost: estimateTripCost(dest, days)
    }));

    let filtered = base;
    let styleRelaxed = false;

    if (style !== "any") filtered = base.filter((d) => d.bestFor.includes(style));
    filtered = filtered.filter((d) => d.totalCost <= budget);

    if (filtered.length === 0) {
      filtered = base.filter((d) => d.totalCost <= budget);
      styleRelaxed = true;
    }

    const typeFilter = filterType ? filterType.value : "all";
    if (typeFilter !== "all") {
      filtered = filtered.filter((d) => {
        if (typeFilter === "city" || typeFilter === "nature") return d.type === typeFilter;
        return d.bestFor.includes(typeFilter); // beach/family/roadtrip
      });
    }

    if (sortSelect) {
      const sortVal = sortSelect.value;
      if (sortVal === "price-asc") filtered.sort((a, b) => a.totalCost - b.totalCost);
      else if (sortVal === "price-desc") filtered.sort((a, b) => b.totalCost - a.totalCost);
      else if (sortVal === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name));
      else if (sortVal === "name-desc") filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    const delay = isQuick ? 0 : 600;

    setTimeout(() => {
      if (!isQuick) resultsLoader.classList.add("hidden");

      resultsContainer.innerHTML = "";

      if (filtered.length === 0) {
        resultsHint.textContent =
          "No trips found under this budget. Try increasing your budget or reducing your days.";
        return;
      }

      resultsHint.textContent = styleRelaxed
        ? "No exact matches for that travel style, so here are the best budget-friendly trips instead:"
        : "Here are some trip ideas that fit your budget:";

      filtered.forEach((dest, index) => {
        const perDay = Math.round(dest.totalCost / days);

        const flightCost = dest.avgFlightCost;
        const hotelCost = dest.avgHotelPerNight * (days - 1);
        const foodCost = dest.dailyFoodCost * days;
        const total = flightCost + hotelCost + foodCost || 1;

        const flightPct = Math.round((flightCost / total) * 100);
        const hotelPct = Math.round((hotelCost / total) * 100);
        const foodPct = 100 - flightPct - hotelPct;

        const card = document.createElement("div");
        card.className = "trip-card";
        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `
          <div class="trip-image">
            <img src="${dest.image}" alt="${dest.name}">
          </div>
          <div class="trip-header-row">
            <div class="trip-title">${dest.name}</div>
            <div class="trip-tag">${dest.type.toUpperCase()}</div>
          </div>
          <p class="trip-meta">${dest.short}</p>
          <p class="trip-meta">
            Est. flight: $${dest.avgFlightCost} • Hotel/night: $${dest.avgHotelPerNight} • Food/day: $${dest.dailyFoodCost}
          </p>
          <div class="cost-bar">
            <div class="cost-segment flight" style="width:${flightPct}%"></div>
            <div class="cost-segment hotel" style="width:${hotelPct}%"></div>
            <div class="cost-segment food" style="width:${foodPct}%"></div>
          </div>
          <div class="cost-labels">
            <span>✈️ ${flightPct}%</span>
            <span>🏨 ${hotelPct}%</span>
            <span>🍔 ${foodPct}%</span>
          </div>
          <p class="trip-cost">
            Estimated total: $${dest.totalCost} (about $${perDay} per day)
          </p>
          <div class="trip-actions">
            <button class="view-btn" data-id="${dest.id}">View Itinerary</button>
            <button class="save-btn" data-id="${dest.id}">⭐ Save Trip</button>
            <button class="btn-compare" data-id="${dest.id}">Compare</button>
          </div>
        `;

        resultsContainer.appendChild(card);
      });

      // View itinerary
      resultsContainer.querySelectorAll(".view-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-id"));
          const selected = destinations.find((d) => d.id === id);
          if (selected) renderItinerary(selected, days, { season, style });
        });
      });

      // Save trip -> MySQL via backend
      resultsContainer.querySelectorAll(".save-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!authToken || !currentUser) {
            showToast("Login to save trips.", "warning");
            return;
          }

          const id = Number(btn.getAttribute("data-id"));
          const selected = filtered.find((d) => d.id === id);
          if (!selected) return;

          try {
            const res = await fetch(`${API_BASE}/saved-trips`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${authToken}`
              },
              body: JSON.stringify({
                destination: selected.name,
                days,
                total_cost: selected.totalCost
              })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Failed to save");

            showToast("Trip saved to database ✅", "success");

            await loadSavedTripsFromDB();
            renderSavedTrips();
          } catch (err) {
            console.error(err);
            showToast(err.message || "Server error saving trip", "warning");
          }
        });
      });

      // Compare
      resultsContainer.querySelectorAll(".btn-compare").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = Number(btn.dataset.id);
          const selected = filtered.find((d) => d.id === id);
          if (!selected) return;

          const exists = compareTrips.some((t) => t.id === selected.id && t.days === days);
          if (exists) {
            showToast("Already in compare list.", "warning");
            return;
          }

          if (compareTrips.length >= 3) {
            showToast("You can compare up to 3 trips at a time.", "warning");
            return;
          }

          compareTrips.push({ id: selected.id, days, total_Cost: selected.totalCost });
          renderComparePanel();
          showToast("Added to compare.", "success");
        });
      });

      if (isQuick) showToast("Updated results for filter/sort.", "info");
      else resultsSection.scrollIntoView({ behavior: "smooth" });
    }, delay);
  });

  // Hash itinerary open
  const hash = window.location.hash;
  if (hash.startsWith("#trip=")) {
    const params = new URLSearchParams(hash.replace("#", ""));
    const id = Number(params.get("trip"));
    const days = Number(params.get("days") || "5");
    const dest = destinations.find((d) => d.id === id);
    if (dest) renderItinerary(dest, days, { season: "any", style: "any" });
  }
});

import { BsCarFront, BsClock, BsGlobe, BsHeadphones, BsStar, BsTruck } from "react-icons/bs";
import { PiCarThin, PiCheckCircleThin, PiCreditCardThin, PiKeyThin } from "react-icons/pi";

export const heroData = {
  heroTxt: '',
  specs: [
    {title: 'Year', value: '2016'},
    {title: 'KM/Day', value: '220'},
    {title: 'Engine', value: 'V7'},
  ]
}

export const carCategories = [
  "sports",
  "luxury",
  "suv",
  "exotic",
  "economy"
];

export const carsList = {
  sports: {
    title: "sports",
    list: [
      {
        name: "Chevrolet Corvette",
        price: "From 1200 AED",
        specs: "Auto transmission - Full insurance",
        image: "corvette"
      },
      {
        name: "Mercedes-Benz G55 V8",
        price: "From 1500 AED",
        specs: "Auto transmission - Full insurance",
        image: "g55"
      },
      {
        name: "Porsche 718 Cayman",
        price: "From 1700 AED",
        specs: "Auto transmission - Full insurance",
        image: "cayman"
      },
      {
        name: "BMW M4",
        price: "From 1600 AED",
        specs: "Auto transmission - Full insurance",
        image: "m4"
      }
    ]
  },

  luxury: {
    title: "luxury",
    list: [
      {
        name: "Rolls Royce Ghost",
        price: "From 3500 AED",
        specs: "Chauffeur available - Premium package",
        image: "ghost"
      },
      {
        name: "Bentley Continental GT",
        price: "From 3200 AED",
        specs: "Auto transmission - Leather interior",
        image: "continental"
      },
      {
        name: "Mercedes-Benz S-Class",
        price: "From 2800 AED",
        specs: "Auto transmission - Luxury comfort pack",
        image: "sclass"
      },
      {
        name: "BMW 7 Series",
        price: "From 2600 AED",
        specs: "Auto transmission - Executive lounge seating",
        image: "7series"
      }
    ]
  },

  suv: {
    title: "suv",
    list: [
      {
        name: "Range Rover Sport",
        price: "From 2000 AED",
        specs: "Auto transmission - Full insurance",
        image: "rangerover"
      },
      {
        name: "Lamborghini Urus",
        price: "From 2800 AED",
        specs: "Auto transmission - Performance SUV",
        image: "urus"
      },
      {
        name: "Mercedes-Benz G-Wagon",
        price: "From 3000 AED",
        specs: "Auto transmission - AMG Edition",
        image: "gwagon"
      },
      {
        name: "Cadillac Escalade",
        price: "From 2200 AED",
        specs: "Auto transmission - Luxury full-size SUV",
        image: "escalade"
      }
    ]
  },

  exotic: {
    title: "exotic",
    list: [
      {
        name: "Lamborghini Aventador",
        price: "From 5000 AED",
        specs: "V12 - Auto transmission",
        image: "aventador"
      },
      {
        name: "Ferrari 488 GTB",
        price: "From 4800 AED",
        specs: "V8 Twin Turbo - Auto transmission",
        image: "ferrari488"
      },
      {
        name: "McLaren 720S",
        price: "From 5200 AED",
        specs: "Twin Turbo V8 - Track mode",
        image: "mclaren720s"
      },
      {
        name: "Bugatti Chiron",
        price: "From 9000 AED",
        specs: "Quad Turbo W16 - Hypercar",
        image: "chiron"
      }
    ]
  },

  economy: {
    title: "economy",
    list: [
      {
        name: "Toyota Corolla",
        price: "From 300 AED",
        specs: "Auto transmission - Fuel efficient",
        image: "corolla"
      },
      {
        name: "Nissan Sunny",
        price: "From 250 AED",
        specs: "Auto transmission - Compact sedan",
        image: "sunny"
      },
      {
        name: "Hyundai Elantra",
        price: "From 280 AED",
        specs: "Auto transmission - Modern comfort",
        image: "elantra"
      },
      {
        name: "Kia Rio",
        price: "From 220 AED",
        specs: "Auto transmission - Affordable option",
        image: "rio"
      }
    ]
  }
};


export const aboutData = {
  abtText: 
    "Founded by a collective of automotive enthusiasts and customer service specialists, we are dedicated to delivering a seamless and tailored rental experience. We serve discerning clients who value sophistication, comfort, and performance. Our mission is to set the benchmark in luxury car rental, offering a meticulously curated fleet that caters to business travelers, tourists seeking indulgence, and individuals celebrating life’s most memorable occasions.",
    
  abtStats: [
    {
      value: 5,
      suffix: "Years",
      statTxt: "Of Driving Excellence"
    },
    {
      value: 2500,
      statTxt: "Successful Rentals Completed"
    },
    {
      value: 320,
      statTxt: "Corporate Clients Worldwide"
    },
    {
      value: 150,
      statTxt: "Premium Vehicles in Fleet"
    }
  ]
}

export const servicesData = {
  lgTitle: {
    title: "Our Premium Services",
    subtitle: "Tailored to match your lifestyle and needs"
  },
  services: [
    {
      title: "Chauffeur-Driven Rentals",
      txt: "Enjoy the comfort of luxury vehicles with professional, discreet chauffeurs for business or leisure."
    },
    {
      title: "Tourist Luxury Packages",
      txt: "Explore the city or the desert in style with premium cars designed to elevate your travel experience."
    },
    {
      title: "Photoshoots & Events",
      txt: "Add prestige to your wedding, photoshoot, or corporate event with exotic and luxury vehicles."
    },
    {
      title: "Flexible Rental Plans",
      txt: "Choose from hourly, daily, weekly, or monthly rental options tailored to your schedule."
    }
  ]
}


export const rentProcessData = [
  {
    title: "Browse & Choose",
    txt: "Select your dream car from our exclusive collection, filtered by category and preference.",
    placement: 'lg:row-start-3',
    icon: PiCarThin
  },
  {
    title: "Book & Confirm",
    txt: "Reserve your vehicle in minutes with our secure online booking system.",
    placement: 'lg:row-start-3',
    icon: PiCheckCircleThin
  },
  {
    title: "Payment Made Simple",
    txt: "Enjoy flexible and secure payment methods, ensuring peace of mind every step of the way.",
    placement: 'lg:row-start-2 lg:col-start-3',
    icon: PiCreditCardThin
  },
  {
    title: "Drive in Style",
    txt: "Pick up your vehicle or have it delivered to your location—then enjoy the ultimate driving experience.",
    placement: 'lg:row-start-3 lg:col-start-4',
    icon: PiKeyThin
  },
]

export const benefitsCards = [
  {
    title: "Premium Fleet",
    txt: "From exotic supercars to executive sedans, every vehicle in our fleet is handpicked for quality and performance.",
    placement: "col-span-3 lg:row-start-2 lg:col-start-3 lg:col-span-2",
    icon: BsCarFront
  },
  {
    title: "24/7 Support",
    txt: "Our dedicated concierge team is available around the clock to ensure your journey runs smoothly.",
    placement: "lg:row-start-3 lg:col-span-2",
    icon: BsHeadphones
  },
  {
    title: "Flexible Packages",
    txt: "Choose rental durations that match your needs—from hourly to long-term leasing options.",
    placement: "lg:row-start-3 lg:col-start-3",
    icon: BsClock
  },
  {
    title: "Worldwide Standards",
    txt: "We uphold global benchmarks for safety, maintenance, and client service in every rental.",
    placement: "lg:row-start-3 lg:col-start-4",
    icon: BsGlobe
  },
  {
    title: "Doorstep Delivery",
    txt: "Have your selected vehicle delivered directly to your hotel, office, or residence for maximum convenience.",
    placement: "lg:row-start-4 col-start-2 lg:col-start-3",
    icon: BsTruck
  },
  {
    title: "Luxury Experience",
    txt: "It’s not just about the car—it’s about the prestige, comfort, and unforgettable memories.",
    placement: "lg:row-start-4 col-start-3 lg:col-start-4",
    icon: BsStar
  }
]

export const socialsData = [
  {
    likes: 456,
    dots: 3
  },
  {
    likes: 356,
    dots: 5
  },
  {
    likes: 613,
    dots: 2
  },
  {
    likes: 526,
    dots: 4
  },
]

export const footerLinks = [
  {
    title: 'navigation',
    links: [ 'home', 'projects', 'about', 'news']
  },
  {
    title: 'social media',
    links: [ 'instagram', 'facebook', 'threads', 'twitter' ]
  }
]

// constants
export const reviewsData = {
  lgTitle: {
    title: "Client Experiences",
    subtitle: "Hear what our customers say about us"
  },
  reviews: [
    {
      name: "Olivia M.",
      location: "Dubai, UAE",
      rating: 5,
      txt: "The chauffeur service was flawless. The car was immaculate and the driver professional yet discreet. It completely elevated my business trip."
    },
    {
      name: "Daniel K.",
      location: "London, UK",
      rating: 5,
      txt: "Rented a G-Wagon for my wedding photoshoot—absolutely stunning. The booking process was smooth and the car exceeded expectations."
    },
    {
      name: "Sophia R.",
      location: "Doha, Qatar",
      rating: 4,
      txt: "Great experience exploring the desert in style. I wish the car had been delivered a little earlier, but everything else was perfect."
    },
    {
      name: "James T.",
      location: "New York, USA",
      rating: 5,
      txt: "Professional, reliable, and top-tier cars. The flexible rental plan made it easy to extend my booking without hassle."
    },
    {
      name: "Aisha L.",
      location: "Abu Dhabi, UAE",
      rating: 5,
      txt: "Booked a Maybach for a corporate event. The presence it added was unmatched. The team handled everything seamlessly."
    }
  ]
}

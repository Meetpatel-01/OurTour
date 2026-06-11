import { Tour } from "../types";

export const tours: Tour[] = [
  {
    id: "vn-grand-highlight",
    code: "TGA-VN-010",
    title: "Grand Vietnam Highlights",
    tagline: "Experience the soul of Vietnam from North to South",
    description:
      "An immersive journey through the gems of Vietnam. Cruise through the legendary limestone karsts of Ha Long Bay, walk along the lantern-lit streets of ancient Hoi An heritage town, sample mouthwatering Hanoi street food, and navigate the bubbling network of water markets in the Mekong Delta near Ho Chi Minh City.",
    durationDays: 10,
    pricePerPerson: 1050,
    discountPrice: 945,
    destinationCountry: "Vietnam",
    citiesCovered: [
      "Hanoi",
      "Ha Long Bay",
      "Hoi An",
      "Da Nang",
      "Ho Chi Minh City",
      "Mekong Delta",
    ],
    travelStyle: "Classic",
    difficulty: "Easy",
    mainImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "9 Nights accommodation in handpicked 4-star boutique hotels",
      "Daily international buffet breakfast (10)",
      "Scenic luxury cruise boat in Ha Long Bay with seafood lunch",
      "Private air-conditioned SUV transfer throughout the journey",
      "Domestic flights: Hanoi to Da Nang, Da Nang to Ho Chi Minh City",
      "Professional English-speaking local tour guide during excursions",
      "All entrance fees to historical monuments, sanctuaries, and national parks",
      "Traditional hand-basket boat sailing in Bay Mau coconut forest",
      "Complimentary bottled water and refreshing towels",
    ],
    whatsExcluded: [
      "International flight tickets to Hanoi and from Ho Chi Minh City",
      "Vietnam entry visa fees (if applicable)",
      "Travel wellness & personal liability insurance",
      "Meals not specified in the detailed itinerary",
      "Gratuities and tips for driver and local tour guides ($5-10 per day recommended)",
      "Personal expenditures (souvenirs, laundry, spa services, high-speed SIM cards)",
    ],
    rating: 4.9,
    reviewsCount: 148,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Hanoi & Traditional Street Food Walk",
        description:
          "Arrive at Noi Bai International Airport. Your private chauffeur will greet you and transfer you to your boutique hotel in the heart of Hanoi Old Quarter. In the evening, join an intimate street food tour tasting Pho, Bun Cha, and egg coffee.",
        meals: ["D"],
        location: "Hanoi",
      },
      {
        day: 2,
        title: "Hanoi Cultural Heritage Discovery",
        description:
          "Explore the capital. Visit Ho Chi Minh Mausoleum, the historic One Pillar Pagoda, the peaceful Temple of Literature (Vietnam ancient university), and the breathtaking Hoan Kiem Lake. Spend the evening enjoying a Water Puppet Show.",
        meals: ["B", "L"],
        location: "Hanoi",
      },
      {
        day: 3,
        title: "Hanoi to Ha Long Bay Overnight Luxury Cruise",
        description:
          "Drive through beautiful rice fields to Ha Long Bay. Board your luxury wooden junk cruise ship. Savor a gourmet fresh seafood lunch while gliding past mystical emerald karst islands. Explore a hidden cave and kayak at sunset.",
        meals: ["B", "L", "D"],
        location: "Ha Long Bay",
      },
      {
        day: 4,
        title: "Ha Long Bay Sunrise Tai-Chi & Flight to Hoi An",
        description:
          "Start your day with a calming Tai-Chi session on the high sun deck. Visit a floating pearl farm. Disembark the cruise and transfer to Hanoi Airport for your flight to Da Nang. Drive down the coast to the magical town of Hoi An.",
        meals: ["B", "L"],
        location: "Hoi An",
      },
      {
        day: 5,
        title: "Hoi An Lantern Town Walking Tour & Cooking Class",
        description:
          "Discover the ancient merchant quarters of Hoi An, including the century-old Japanese Covered Bridge and Assembly Halls. Later, cruise to a local organic farm for an interactive step-by-step Vietnamese cooking masterclass.",
        meals: ["B", "L"],
        location: "Hoi An",
      },
      {
        day: 6,
        title: "Eco-farming, Basket Boat Adventure & Da Nang Marble Mountains",
        description:
          "Glide on traditional bamboo basket boats through the therapeutic water coconut forest. In the afternoon, visit the dramatic Marble Mountains in Da Nang with caves, shrines, and high panoramic coastline lookouts.",
        meals: ["B", "L"],
        location: "Hoi An / Da Nang",
      },
      {
        day: 7,
        title: "Flight to Saigon & Bustling Historic Sights",
        description:
          "Transfer to Da Nang Airport for your flight to Saigon (Ho Chi Minh City). Upon arrival, check in and explore the historic landmarks: War Remnants Museum, Independent Palace, Notre Dame Cathedral, and Post Office.",
        meals: ["B"],
        location: "Ho Chi Minh City",
      },
      {
        day: 8,
        title: "Cu Chi Tunnels - Historical Underground Complex",
        description:
          "Travel out to the legendary Cu Chi Tunnels. Walk through this immense network of subterranean war tunnels, learning about troop survival and life underground. Return to Ho Chi Minh City for an evening dinner cruise on the Saigon River.",
        meals: ["B", "L", "D"],
        location: "Ho Chi Minh City / Cu Chi",
      },
      {
        day: 9,
        title: "Mekong Delta Riverine Life & Floating Markets",
        description:
          "Take a day excursion into Ben Tre in the Mekong Delta. Travel along small tropical canals by rowing boats, visit coconut processing workshops, taste fresh tropical dragon fruit, and enjoy local Vietnamese folk music.",
        meals: ["B", "L"],
        location: "Mekong Delta",
      },
      {
        day: 10,
        title: "Souvenir Shopping & Final Departure",
        description:
          "Enjoy a leisurely breakfast at the hotel, scroll through local markets (like Ben Thanh) for unique gifts, clothes, and robust coffee. Your private car will drive you safely to Tan Son Nhat Airport for your home flight.",
        meals: ["B"],
        location: "Ho Chi Minh City",
      },
    ],
  },
  {
    id: "th-amazing-kingdom",
    code: "TGA-TH-008",
    title: "Amazing Thailand Kingdoms & Islands",
    tagline:
      "Discover majestic temples, misty cultural hills, and warm turquoise shores",
    description:
      "An elegant blend of Thailands absolute best. Witness the sparkling royal treasures of Bangkok, venture north to the mist-covered mountain valleys of Chiang Mai to walk with rescued gentle giants, and wind down on the pure white sands of Phuket island.",
    durationDays: 8,
    pricePerPerson: 920,
    discountPrice: 850,
    destinationCountry: "Thailand",
    citiesCovered: ["Bangkok", "Chiang Mai", "Phuket", "Phi Phi Islands"],
    travelStyle: "Luxury",
    difficulty: "Easy",
    mainImage:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "7 Nights in premium 4-5 star luxury resort hotels",
      "Daily international hot breakfast (7)",
      "Scenic longtail boat tour along the Bangkok Chao Phraya River",
      "Full-day ethical Elephant Sanctuary excursion with lunch included",
      "Private transfers in air-conditioned deluxe tourist sprinter vans",
      "Domestic flights: Bangkok to Chiang Mai, Chiang Mai to Phuket",
      "Professional certified Thai local guide",
      "Full-day Phi Phi Islands speedboat excursion with snorkeling gear",
      "Fresh tropical fruits and refreshing drinks on transfers",
    ],
    whatsExcluded: [
      "International airline fees to Bangkok and out of Phuket",
      "Thailand visa service fees (if applicable)",
      "Travelers medical & flight coverage insurance",
      "Evening dinners not specifically highlighted in itinerary list",
      "Personal spending, dry-cleaning, and minibar usages",
      "Gratuities for driver, boat captains, and expert local guides",
    ],
    rating: 4.85,
    reviewsCount: 112,
    itinerary: [
      {
        day: 1,
        title: "Sawasdee Bangkok - Chao Phraya River Journey",
        description:
          "Arrive in Bangkok. Meet your chauffeur and check into your luxury riverside hotel. Take a relaxing late afternoon longtail boat canal tour, feeding river fish and spotting traditional stilt houses.",
        meals: ["D"],
        location: "Bangkok",
      },
      {
        day: 2,
        title: "The Grand Palace & Sacred Temple Circuit",
        description:
          "Explore Taylored royal heritage. Visit the gold-domed Grand Palace, Wat Phra Kaew (Temple of Emerald Buddha), Wat Pho holding the giant Reclining Buddha, and cross the river to Wat Arun (Temple of Dawn) with its complex pottery porcelain spires.",
        meals: ["B", "L"],
        location: "Bangkok",
      },
      {
        day: 3,
        title: "Flight to Chiang Mai & Golden Mountain Temple",
        description:
          "Fly north to the mountain city of Chiang Mai. Upon arrival, scale the winding steps up to Wat Phra That Doi Suthep, a glittering golden mountain-top sanctuary. Catch a panoramic view across the entire misty valley.",
        meals: ["B"],
        location: "Chiang Mai",
      },
      {
        day: 4,
        title: "Full-Day Ethical Elephant Care Sanctuary Tour",
        description:
          "Escape to a natural sanctuary in the Doi Inthanon valleys. Walk alongside rescued majestic elephants in their tranquil home, prepare organic herbal medicine balls, bathe them in the river mud, and feast on a rustic Thai jungle lunch.",
        meals: ["B", "L"],
        location: "Chiang Mai",
      },
      {
        day: 5,
        title: "Chiang Mai Culinary Market Walk & Flight to Phuket",
        description:
          "Walk through local warorot market testing northern spices. Fly south to the sunny shores of Phuket island. Check into an elegant ocean-view beachside resort. Unwind beside the infinity pool at sunset.",
        meals: ["B"],
        location: "Phuket",
      },
      {
        day: 6,
        title: "Speedboat Excursion to Phi Phi Lagoons & Snorkeling",
        description:
          "Hop on a high-speed catamaran/speedboat to the majestic Phi Phi Ley. Swim in the neon-blue waters of Pileh Lagoon, visit the legendary Maya Bay, snorkel among thriving coral reefs, and enjoy a seaside buffet banquet.",
        meals: ["B", "L"],
        location: "Phi Phi Islands",
      },
      {
        day: 7,
        title: "Leisurely Seaside Sunset catamaran & Farwell feast",
        description:
          "Spend your day resting or shopping in Old Phuket Town. At 4 PM, board a premium catamaran charter for a majestic sunset sail past Promthep Cape, followed by a romantic farewell Thai seafood dinner right on the beach.",
        meals: ["B", "D"],
        location: "Phuket",
      },
      {
        day: 8,
        title: "Farewell Thailand Departure",
        description:
          "Enjoy a slow morning at the resort. Pack up and buy some dried mangoes or silk. Your driver will transfer you to Phuket International Airport for your return home flight.",
        meals: ["B"],
        location: "Phuket",
      },
    ],
  },
  {
    id: "cbd-angkor-wonder",
    code: "TGA-KH-005",
    title: "Angkor Archaeological Wonders",
    tagline: "Step back in time to the heart of the glorious Khmer Empire",
    description:
      "An elegant archaeological and cultural pilgrimage of Siem Reap. Witness the world-famous stone temples of Angkor, enjoy traditional Apsara dance banquets, and sail across Southeast Asias largest Biospherelake.",
    durationDays: 5,
    pricePerPerson: 580,
    discountPrice: 499,
    destinationCountry: "Cambodia",
    citiesCovered: ["Siem Reap", "Angkor Wat Complex", "Floating Village"],
    travelStyle: "Cultural",
    difficulty: "Moderate",
    mainImage:
      "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "4 Nights boutique heritage hotel stays",
      "Daily delicious Cambodian breakfast (4)",
      "3-day official Angkor archaeological temple pass",
      "Tuk-tuk and air-conditioned car private transfers as per routine",
      "Professional certified Khmer local historian and tour guide",
      "VIP seats at the traditional Cambodian Apsara Dance Show & Feast",
      "Private wooden boat cruise to the Kompong Phluk floating wetlands",
      "Fresh coconuts, cold icebox bottles, and scented cold towels",
    ],
    whatsExcluded: [
      "International flight costs to Siem Reap Airport",
      "Cambodia visa airport stamping charges ($30 cash + passport photograph required)",
      "Travel and luggage care comprehensive insurance",
      "Meals and beverages not specified in our itinerary schedule",
      "Personal expenditures, laundry, spa therapies, tips for temple guides",
    ],
    rating: 4.95,
    reviewsCount: 96,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Siem Reap & Iconic Tuk Tuk Orientation",
        description:
          "Arrive at Angkor International Airport. Meet and touch down to be escorted by your local Khmer guide. Check in to your boutique pool hotel. Take an evening nostalgic Tuk Tuk ride around the vibrant Pub Street area.",
        meals: ["D"],
        location: "Siem Reap",
      },
      {
        day: 2,
        title: "Angkor Wat Magical Sunrise & Epic Temple Tour",
        description:
          "Rise early at 4:30 AM to catch the legendary sunrise casting purple halos behind Angkor Wat five lotus-shaped towers. Tour the colossal temple gallery, then explore the tree-strangled Ta Prohm (Tomb Raider) Temple.",
        meals: ["B", "L"],
        location: "Angkor Wat Complex",
      },
      {
        day: 3,
        title: "Great walled Angkor Thom, Giant Stone Faces & Banteay Srei",
        description:
          "Discover the walled temple-city of Angkor Thom. Marvel at Bayon Temple’s 216 giant smiling stone faces of Avalokiteshvara. Later, travel to the countryside to see Banteay Srei, a exquisite pink sandstone temple decorated with intricate royal carvings.",
        meals: ["B", "L"],
        location: "Siem Reap / Banteay Srei",
      },
      {
        day: 4,
        title: "Great Tonle Sap Lake Biosphere Floating Villages",
        description:
          "Travel to Tonle Sap Lake, Southeast Asia largest freshwater body. Board a private longtail boat to Kompong Phluk floating community. Glide past stilt-houses up to 9 meters high, schools, and floating forest canopies.",
        meals: ["B", "L", "D"],
        location: "Tonle Sap floating forest",
      },
      {
        day: 5,
        title: "Siem Reap Heritage Markets & Flight Departure",
        description:
          "Visit the Old Market (Psar Chaa) to purchase Cambodian spices, handwoven silk kramas, and stonemason souvenirs. Transfer to the airport for your onward flight, clutching unforgettable memories of Angkor.",
        meals: ["B"],
        location: "Siem Reap",
      },
    ],
  },
  {
    id: "id-bali-temple",
    code: "TGA-ID-006",
    title: "Bali Sacred Ubud & Beaches Escape",
    tagline:
      "A luxurious rejuvenation among terraced forests and pristine beaches",
    description:
      "Immerse into Bali cultural core and ocean views. Travel through Ubud organic rice terraces, discover holy purifying mountain spring water temples, watch cultural Kecak fire dances, and lodge at premium beach sanctuaries.",
    durationDays: 6,
    pricePerPerson: 750,
    discountPrice: 690,
    destinationCountry: "Indonesia",
    citiesCovered: ["Ubud", "Kintamani", "Seminyak", "Uluwatu"],
    travelStyle: "Family",
    difficulty: "Easy",
    mainImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "5 Nights in upscale 4-5 star luxury resort villas with pool access",
      "Daily organic tropical breakfast (5)",
      "Uluwatu Cliff temple Kecak Fire and Dance performance entry ticket",
      "Private air-conditioned premium SUV on all transfers and tours",
      "Experienced English-speaking Balinese local driver and destination guide",
      "Purification spring experience with sacred sarong at Tirta Empul",
      "All toll fares, fuel, driver allowances, and entrance tickets",
    ],
    whatsExcluded: [
      "International flights arriving to and departure from Denpasar Bali (DPS)",
      "Indonesia Visa on Arrival (VoA) fee (approximately $35 payable on arrival)",
      "Travel and personal item security insurance coverage",
      "Personal spending, laundry services, and alcoholic drinks",
    ],
    rating: 4.92,
    reviewsCount: 84,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Ubud - Artistic Cultural Heart",
        description:
          "Arrive at Bali Ngurah Rai Airport. Your private travel chauffeur will greet you and drive you to Ubud. Check into your tropical valley resort overlooking green jungle palms. Spend a serene evening at leisure.",
        meals: ["D"],
        location: "Ubud",
      },
      {
        day: 2,
        title: "Ubud Tegallalang Rice Terraces, Tirta Empul Purification",
        description:
          "Walk through Tegallalang scenic curves. Visit the ancient spring temple Tirta Empul, wrapping yourself in a ceremonial sarong to step into the crystal-clear pools for an authentic mountain water body blessing.",
        meals: ["B", "L"],
        location: "Ubud",
      },
      {
        day: 3,
        title: "Kintamani Batur Volcano Vista & Monkey Forest",
        description:
          "Drive up to Kintamani to witness the majestic Mt. Batur active volcano and its sapphire crater lake. After lunch, walk through Ubud sacred monkey forest keeping your camera ready for playful long-tailed macaques.",
        meals: ["B", "L"],
        location: "Kintamani / Ubud",
      },
      {
        day: 4,
        title: "Transfer to Seminyak & Iconic Coastal Sunsets",
        description:
          "Check out of Ubud and drive to Seminyak coastal resort. Unwind on Seminyak beach. Enjoy a luxury beach club, sitting on colorful bean bags under the warm Balinese skies with acoustic live music.",
        meals: ["B"],
        location: "Seminyak",
      },
      {
        day: 5,
        title: "Uluwatu Majestic Ocean Cliff, Kecak Fire & Seafood Dinner",
        description:
          "Travel down to Uluwatu temple perched on a cliff 70 meters above roaring Indian Ocean waves. At sunset, witness the electric, polyrhythmic Kecak Fire Dance, followed by a beachfront candlelit seafood dinner at Jimbaran Bay.",
        meals: ["B", "D"],
        location: "Uluwatu / Jimbaran",
      },
      {
        day: 6,
        title: "Spa Rejuvenation & Flight Departure",
        description:
          "Indulge in a relaxing 2-hour Balinese massage at a beachside spa before packing your bags. Your chauffeur drives you back to Denpasar Airport for your return home flight.",
        meals: ["B"],
        location: "Denpasar",
      },
    ],
  },
  {
    id: "jp-classic-golden",
    code: "TGA-JP-012",
    title: "Japan Classic Golden Route",
    tagline:
      "Journey from futuristic Tokyo to the serene shrines and temples of Kyoto",
    description:
      "Experience the harmonious blend of ultra-modern technology and timeless cultural traditions. Speed through Mount Fuji scenery on the Shinkansen bullet train, sample fresh sushi in Tokyo, walk the bamboo groves of Arashiyama, and marvel at the bright vermilion gates of Kyoto.",
    durationDays: 9,
    pricePerPerson: 1450,
    discountPrice: 1350,
    destinationCountry: "Japan",
    citiesCovered: ["Tokyo", "Hakone", "Mount Fuji", "Kyoto", "Nara", "Osaka"],
    travelStyle: "Cultural",
    difficulty: "Moderate",
    mainImage:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "8 Nights in highly rated 4-star boutique Japanese business & resort hotels",
      "Daily authentic Japanese and Western breakfast (8)",
      "Sublime 7-Day Unlimited JR Rail Bullet Train Pass",
      "Deluxe private transfer on airport arrival and final departure days",
      "Breathtaking Lake Ashi Cable Car & Pirate Boat Scented Sightseeing Cruise",
      "Experienced English-speaking local cultural historian guides",
      "Gourmet Multi-course traditional Kaiseki dinner in Hakone Ryokan",
    ],
    whatsExcluded: [
      "International flights arriving to Haneda/Narita and leaving from Kansai Airport",
      "Japan tourist visa fees (if applicable)",
      "Comprehensive traveler liability & medical insurance",
      "Personal spending, vending machines, laundry, and daily lunch budgets",
    ],
    rating: 4.96,
    reviewsCount: 164,
    itinerary: [
      {
        day: 1,
        title: "Arrival in Tokyo - City Lights Welcome",
        description:
          "Arrive at Tokyo Narita or Haneda Airport. Greet your private airport coordinator and transfer smoothly to your central Tokyo hotel. Unwind or enjoy a walking tour around Shinjuku golden bar districts.",
        meals: ["D"],
        location: "Tokyo",
      },
      {
        day: 2,
        title: "Asakusa Ancient Temple & Tsukiji Seafood Masterclass",
        description:
          "Visit Senso-ji temple in Asakusa, the oldest Buddhist temple in Tokyo. Stroll down Nakamise shopping arcade. In the afternoon, explore the lively outer Tsukiji market tasting premium sushi, tamagoyaki, and matcha tea.",
        meals: ["B", "L"],
        location: "Tokyo",
      },
      {
        day: 3,
        title: "Meiji Shrine, Harajuku & Futuristic Shibuya Crossing",
        description:
          "Contrast traditional serenity with urban pop culture. Walk the cedar forest trails of Meiji Jingu Shrine. Discover Harajuku’s quirky Takeshita Street, then witness the spectacular pedestrian waves of Shibuya Crossing.",
        meals: ["B"],
        location: "Tokyo",
      },
      {
        day: 4,
        title: "Hakone Hot Springs Ryokan Experience",
        description:
          "Travel to scenic Hakone near Mt. Fuji. Board the funicular ropeway for boiling sulphur vents in Owakudani, cruise Lake Ashi on a pirate boat, and check into a traditional Ryokan to bathe in natural Onsen springs and eat Kaiseki banquet dinner.",
        meals: ["B", "D"],
        location: "Hakone",
      },
      {
        day: 5,
        title: "Bullet Train to Kyoto & Golden Pavillions",
        description:
          "Board the slick Shinkansen bullet train to Kyoto. Arrive in the ancient capital and visit Kinkaku-ji (The Golden Pavilion), covered in brilliant gold leaf. Walk along the preserved wooden streets of Gion district, keeping an eye out for Geishas.",
        meals: ["B"],
        location: "Kyoto",
      },
      {
        day: 6,
        title: "Arashiyama Bamboo Grove & Tenryu-ji Zen Rock Garden",
        description:
          "Listen to the rustling stalks in the towering Arashiyama Bamboo Forest. Explore the glorious halls of Tenryu-ji temple with its dynamic 14th-century landscape stroll garden. Enjoy a traditional Buddhist vegetarian lunch.",
        meals: ["B", "L"],
        location: "Kyoto",
      },
      {
        day: 7,
        title: "Fushimi Inari Shrine & Polite Nara Deer Park",
        description:
          "Walk through thousands of torii gates at Fushimi Inari Shrine. In the afternoon, take a brief trip to Nara to see the colossal Bronze Buddha inside Todai-ji Temple, and feed the polite bowing deer in Nara Park.",
        meals: ["B"],
        location: "Kyoto / Nara",
      },
      {
        day: 8,
        title: "Historical Castle of Osaka & Neon Dotonbori feast",
        description:
          "Transfer to Osaka. Visit the iconic Osaka Castle built in the 16th century. In the evening, feast on street delicacies like Takoyaki and Okonomiyaki among the glowing neon signs of Dotonbori.",
        meals: ["B", "D"],
        location: "Osaka",
      },
      {
        day: 9,
        title: "Final Departure from Kansai Airport",
        description:
          "Savor your final morning in Kansai. Pick up souvenirs of Tokyo bananas and elegant tea. Your private vehicle will transfer you directly to Osaka Kansai Airport (KIX) for your flight home.",
        meals: ["B"],
        location: "Osaka",
      },
    ],
  },
  {
    id: "ch-alpine-wonder",
    code: "TGA-CH-015",
    title: "Switzerland Scenic Alpine Wonders",
    tagline:
      "High elevation glacier lookouts, crystal waters and fairy-tale villages",
    description:
      "Venture through Europe most dramatic landscapes. Board world-famous panoramic trains, cross shimmering turquoise lakes, take high-altitude cable cars past the Matterhorn, and enjoy pristine wooden chalet stays under starry Swiss resort skies.",
    durationDays: 8,
    pricePerPerson: 1680,
    discountPrice: 1599,
    destinationCountry: "Switzerland",
    citiesCovered: [
      "Zurich",
      "Lucerne",
      "Interlaken",
      "Grindelwald",
      "Zermatt",
      "Geneva",
    ],
    travelStyle: "Classic",
    difficulty: "Easy",
    mainImage:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "7 Nights luxury chalet hotel stays with daily mountain views",
      "Daily Swiss alpine organic breakfast (7)",
      "8-Day Consecutive 1st Class Swiss Travel Rail Pass",
      "Lake Lucerne historical steamboat cruise entrance voucher",
      "Scenic Mount Pilatus cogwheel alpine railway ride",
      "Traditional hot Swiss cheese fondue evening banquet in Interlaken",
      "Professional certified alpine resort coordinator and host",
    ],
    whatsExcluded: [
      "International flights arriving to Zurich and departure from Geneva",
      "Schengen visa fees (if applicable)",
      "Personal luggage carrier charges at transit stations",
      "Lunches, personal dinner menus, and mountain ski gear rentals",
    ],
    rating: 4.88,
    reviewsCount: 75,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Zurich - Lakeside Wealth & Culture",
        description:
          "Arrive at Zurich Airport. Activate your first-class Swiss Travel Pass and board the sleek intercity train to your boutique hotel. Take a relaxing late afternoon walk through the medieval streets of Altstadt alongside Limmat River.",
        meals: ["D"],
        location: "Zurich",
      },
      {
        day: 2,
        title: "Scenic Train to Lucerne & chapel Bridge Walking tour",
        description:
          "Take a brief scenic train along Lake Zurich to Lucerne. Walk the historic, flower-adorned Chapel Bridge (Kapellbrücke) dating back to 1333. Set sail on a classic paddle-steamboat around pristine Lake Lucerne.",
        meals: ["B"],
        location: "Lucerne",
      },
      {
        day: 3,
        title: "Mount Pilatus Cogwheel Railway Explorer",
        description:
          "Ascend the world’s steepest cogwheel railway up to Mt. Pilatus (2,132m). Stand top-tier to view the majestic snowy peaks of the Alps. Descend via panoramic cable cars and active aerial ropeways.",
        meals: ["B", "L"],
        location: "Lucerne / Pilatus",
      },
      {
        day: 4,
        title: "GoldenPass Panoramic Express to Interlaken",
        description:
          "Board the golden panoramic train traversing mountain passes and deep valleys to Interlaken, nestled between Lake Thun and Brienz. In the evening, gather for a traditional Swiss cheese fondue experience.",
        meals: ["B", "D"],
        location: "Interlaken",
      },
      {
        day: 5,
        title: "Grindelwald First Cliff Walk & Alpine Adventure",
        description:
          "Take the narrow-gauge mountain railway to Grindelwald. Board the cable car to Grindelwald First and walk the dramatic cliff walk. Return down option with fun glider models or bicycle carts.",
        meals: ["B"],
        location: "Grindelwald / Interlaken",
      },
      {
        day: 6,
        title: "Glacier Town of Zermatt & Majestic Matterhorn peak",
        description:
          "Board the train deep into the Valais canton to car-free Zermatt. Wander the preserved old quarter with wooden chalets dating back to the 16th century. Spot the majestic pyramid peak of the legendary Matterhorn.",
        meals: ["B"],
        location: "Zermatt",
      },
      {
        day: 7,
        title: "Gornergrat Open-Air Cogwheel Train Ride",
        description:
          "Ascend to the Gornergrat ridge (3,089m) on Europe’s highest open-air cogwheel railway. View a panoramic skyline of 29 peaks rising above 4,000 meters and the gargantuan Gorner Glacier. Return to Geneva.",
        meals: ["B", "L"],
        location: "Zermatt / Geneva",
      },
      {
        day: 8,
        title: "Farewell Switzerland - Geneva Jet d'Eau Departure",
        description:
          "Walk alongside Lake Geneva, stopping to snap photos of the famous Jet d'Eau fountain. Hand over your travel passes and transfer to Geneva International Airport (GVA) for your flight home.",
        meals: ["B"],
        location: "Geneva",
      },
    ],
  },
  {
    id: "kr-culture-modern",
    code: "TGA-KR-009",
    title: "South Korea Cultural Heritage",
    tagline:
      "Experience royal Hanok dynasties, delicious K-BBQ, and coastal Busan breezes",
    description:
      "Explore the spectacular juxtaposition of historic temple villages and hyper-modern smart cities. Cycle through Gyeongju’s ancient burial mounds, dress in elegant Hanboks to tour Seoul primary palaces, and watch beautiful seaside sunset temples in seaside Busan.",
    durationDays: 7,
    pricePerPerson: 895,
    discountPrice: 825,
    destinationCountry: "South Korea",
    citiesCovered: ["Seoul", "Gyeongju", "Busan"],
    travelStyle: "Adventure",
    difficulty: "Moderate",
    mainImage:
      "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "6 Nights in luxury 4-star premier urban and traditional Hanok hotels",
      "Daily organic nourishing Korean and international breakfast (6)",
      "High-speed KTX train travel seats: Seoul to Gyeongju and Gyeongju to Busan",
      "Premium Hanok Hanbok traditional dress rental fees",
      "Namsan N Seoul Tower high-altitude observatory entrance lift tickets",
      "Full guiding support by certified Korean local historians",
      "Mouthwatering Korean BBQ welcome banquet and draft lager",
    ],
    whatsExcluded: [
      "International flights to Seoul Incheon/Gimpo and from Busan Gimhae Airport",
      "K-ETA entry authorization application fees (if applicable)",
      "Personal wellness and emergency medical treatment coverage insurance",
      "Souvenirs, K-Beauty product shopping budgets, and laundry services",
    ],
    rating: 4.93,
    reviewsCount: 58,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Seoul - Dynamic City Introduction",
        description:
          "Arrive at Incheon International Airport. Board your deluxe vehicle transfer to your stylish hotel in Myeongdong. Spend the evening exploring the sparkling cosmetics and street food stalls (like spicy rice-cakes and hotteok).",
        meals: ["D"],
        location: "Seoul",
      },
      {
        day: 2,
        title: "Royal Gyeongbokgung palace Hanbok Dressing & Insadong",
        description:
          "Dress in colorful traditional Hanbok garments to enter Gyeongbokgung Palace. Witness the majestic changing of the royal guard ceremony. Afterward, explore the quaint antique tea-houses and art galleries of Insadong.",
        meals: ["B", "L"],
        location: "Seoul",
      },
      {
        day: 3,
        title: "historic Bukchon Hanok Traditional Village & N Seoul Tower",
        description:
          "Walk through Bukchon Hanok Village, viewing hundreds of traditional Korean tiles homes. Later, ascend Namsan Mountain to stand in N Seoul Tower, enjoying 360-degree views of the massive metropolis.",
        meals: ["B"],
        location: "Seoul",
      },
      {
        day: 4,
        title: 'KTX Bullet Train to Gyeongju "The Museum Without Walls"',
        description:
          "Speed south to Gyeongju, capital of the ancient Silla Kingdom. Crawl inside circular royal tombs at Daereungwon, view the iconic Cheomseongdae (East Asia oldest observatory), and see Donggung Palace glow at night.",
        meals: ["B", "L"],
        location: "Gyeongju",
      },
      {
        day: 5,
        title: "Seokguram Grotto, Bulguksa Temple & Transit to Busan",
        description:
          "Visit Bulguksa temple and the sacred stone seated Buddha in Seokguram Grotto (UNECO sites). Transfer on high-speed trains to the bustling southern seaside seaport metropolis, Busan.",
        meals: ["B", "L"],
        location: "Busan",
      },
      {
        day: 6,
        title: "Haedong Yonggungsa Ocean Temple & Haeundae Beach",
        description:
          "Explore the rare, beautiful seaside cliff Buddhist sanctuary Haedong Yonggungsa. In the afternoon, explore Gamcheon Culture Village with colorful artistic houses, and walk alongside Haeundae beach.",
        meals: ["B", "D"],
        location: "Busan",
      },
      {
        day: 7,
        title: "Jagalchi Seafood Market & Final departure",
        description:
          "Explore Jagalchi, Korea’s largest bustling seafood market. Snack on fresh marine food, then pack up for dynamic transfer options to Busan Airport or return KTX to Seoul for home departure.",
        meals: ["B"],
        location: "Busan / Seoul",
      },
    ],
  },
  {
    id: "it-classic-tour",
    code: "TGA-IT-011",
    title: "Italy Historic Renaissance Explorer",
    tagline:
      "Unveil the timeless art, deep history and rustic cuisines of Rome, Florence & Venice",
    description:
      "Walk the footsteps of Julius Caesar and Michelangelo. Witness the ancient architectural marvel of the Colosseum, touch authentic masterpieces inside the Uffizi Gallery in Florence, and glide along peaceful canals on a classical Venetian gondola.",
    durationDays: 7,
    pricePerPerson: 1250,
    discountPrice: 1195,
    destinationCountry: "Italy",
    citiesCovered: ["Rome", "Vatican City", "Florence", "Pisa", "Venice"],
    travelStyle: "Luxury",
    difficulty: "Moderate",
    mainImage:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    whatsIncluded: [
      "6 Nights in outstanding centrally located boutique historic hotels",
      "Daily continental European gourmet breakfast (6)",
      "Express Frecciarossa high-speed rail tickets between cities",
      "Skip-the-line Roman Colosseum and Vatican Museums entrance tickets",
      "Scented historical wine tasting tour in Tuscany hills near Florence",
      "Private iconic gondola ride in historic Venice with local music",
      "Expert art historian guides for all museums and sanctuaries",
    ],
    whatsExcluded: [
      "International flights to Rome Fiumicino and from Venice Marco Polo Airport",
      "Italian municipal hotel tourist taxes (payable directly at reception)",
      "Schengen visa fees (if applicable)",
      "Travel health & personal liability insurance documents",
    ],
    rating: 4.94,
    reviewsCount: 130,
    itinerary: [
      {
        day: 1,
        title: "Welcome to Eternal Rome & Trevi Fountain Walk",
        description:
          "Touch down at Fiumicino Airport. Transfer privately to your boutique hotel in historic central Rome. After settling in, join your guide for a twilight stroll visiting Trevi Fountain, Pantheon and Piazza Navona.",
        meals: ["D"],
        location: "Rome",
      },
      {
        day: 2,
        title: "Colosseum Gladiator Grandeur & Vatican Treasures",
        description:
          "Skip long queues for the Roman Colosseum and Roman Forum. In the afternoon, cross the Tiber river to Vatican City. Marvel at Sistine Chapel ceiling by Michelangelo and St. Peter Basilica dome.",
        meals: ["B", "L"],
        location: "Rome / Vatican",
      },
      {
        day: 3,
        title: "High-Speed Train to Florence & Medici Masterpieces",
        description:
          "Board the hyper-fast Frecciarossa train to Florence. Explore the birthplace of the Renaissance. Stand in awe of Santa Maria del Fiore Duomo, and walk across Ponte Vecchio jeweler shops.",
        meals: ["B"],
        location: "Florence",
      },
      {
        day: 4,
        title: "Uffizi Gallery & Beautiful Tuscan Wine Tasting",
        description:
          "Admire masterpieces by Botticelli and Da Vinci inside Uffizi gallery. Later, escape into Chianti vineyards of the Tuscan countryside, visiting a historic estate for wine-tasting paired with olive oils.",
        meals: ["B", "L"],
        location: "Tuscany / Florence",
      },
      {
        day: 5,
        title: "Leaning Tower of Pisa & Scenic Journey to Venice",
        description:
          "Stop at Pisa field of miracles to view the iconic Leaning Tower. Proceed on the fast train to Venice. Board a traditional vaporetto water taxi to reach your lagoon canal-facing hotel.",
        meals: ["B"],
        location: "Pisa / Venice",
      },
      {
        day: 6,
        title: "St. Mark's Basilica, Doge's Palace & Gondola Ride",
        description:
          "Discover the gold-covered mosaics of St. Mark Cathedral and step over the Bridge of Sighs inside Doge's Palace. At dusk, enjoy a romantic shared gondola journey through the quiet canals of Venice.",
        meals: ["B", "D"],
        location: "Venice",
      },
      {
        day: 7,
        title: "Venetian Glass blowing & Airport Departure",
        description:
          "Visit a traditional artisan workshop on Murano island to witness classical Venetian glass-blowing. Transfer back to Marco Polo Airport (VCE) for your departure flight back home.",
        meals: ["B"],
        location: "Venice",
      },
    ],
  },
];

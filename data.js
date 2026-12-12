// ============================================================================
// INDIA '26 — Itinerary & Editorial Fact Data (Dec 19, 2026 – Jan 1, 2027)
// No booking confirmations, PNRs, passport details, or private addresses.
// ============================================================================

const STOPS = [
  {
    id: "delhi-1",
    title: "New Delhi",
    subtitle: "DEC 21 – 22 · TAJ PALACE",
    transit: "SEA → AMS → DEL (Delta)",
    stay: "Taj Palace, Chanakyapuri",
    weather: "48–70°F · Crisp winter",
    summary: "Arrive 1:10 AM IST after crossing 13.5 time zones. Settle into leafy Chanakyapuri and start with Delhi's grandest Mughal garden-tomb.",
    cards: [
      {
        id: "taj-palace-delhi",
        title: "Taj Palace, New Delhi",
        meta: "DEC 20 – 22 · CHANAKYAPURI · OUR STAY",
        isHotel: true,
        img: "https://media.privateupgrades.com/_data/default-hotel_image/19/96064/taj-palace-new-delhi-12_1400x1400_auto.jpg",
        lead: "Our first home base in India sits inside six acres of lush gardens right in Chanakyapuri, New Delhi's leafy diplomatic enclave — a calm landing pad after our overnight flights from Seattle via Amsterdam.",
        facts: [
          { num: "6 Acres", label: "Gardens in diplomatic Chanakyapuri" },
          { num: "1983", label: "Iconic Delhi landmark opened" },
          { num: "2 Nights", label: "Dec 20 – 22 before flying to Jaipur" }
        ],
        notice: "Look out over the ridge forest behind the pool — Chanakyapuri is one of the greenest, quietest pockets in all of New Delhi."
      },
      {
        id: "humayun-tomb",
        title: "Humayun's Tomb",
        meta: "DEC 21 · 1570 MUGHAL PROTOTYPE",
        img: "https://travelmelodies.com/wp-content/uploads/2019/05/travel-melodies-humayuns-tomb-in-delhi-india-garden-tomb.jpg",
        lead: "Commissioned by Empress Bega Begum in 1569–70, Humayun's Tomb was the very first garden-tomb built on the Indian subcontinent — inventing the red-sandstone-and-white-marble dome grammar that inspired the Taj Mahal over sixty years later.",
        facts: [
          { num: "1570", label: "Completed 60+ yrs before Taj Mahal" },
          { num: "150+", label: "Mughal royals buried in the complex" },
          { num: "42.5m", label: "Double-shell white marble dome height" }
        ],
        notice: "Look at the symmetrical double dome — an outer marble shell rises dramatically into the sky while an inner ceiling keeps the central chamber intimate and echoing."
      },
      {
        id: "charbagh-gardens",
        title: "The Charbagh Water Gardens",
        meta: "UNESCO · GEOMETRIC PARADISE",
        img: "https://images.pexels.com/photos/34202880/pexels-photo-34202880/free-photo-of-aerial-view-of-humayun-s-tomb-garden-in-delhi.jpeg",
        lead: "Surrounding the tomb is a 30-acre Persian Charbagh ('four gardens') divided by intersecting shallow stone water channels designed to mirror paradise — gravity-fed without modern pumps.",
        facts: [
          { num: "30", label: "Acres of walled Mughal parkland" },
          { num: "4×4", label: "Quadrants split into 36 squares" },
          { num: "1993", label: "Named a UNESCO World Heritage Site" }
        ],
        notice: "Follow the narrow stone water channels outward from the main plinth — they align precisely with the cardinal compass directions."
      },
      {
        id: "delhi-winter",
        title: "Winter Chai & Arrival",
        meta: "DEC 21 · +13.5 HRS AHEAD OF SEATTLE",
        img: "https://images.pexels.com/photos/36662612/pexels-photo-36662612/free-photo-of-traditional-clay-cup-masala-chai-street-vendor.jpeg?auto=compress&w=1260&h=750&dpr=1",
        lead: "Late December in Delhi has cool misty mornings, low golden sun, and steaming terracotta cups of ginger-cardamom chai to shake off the jet lag before catching our morning hop to Jaipur.",
        facts: [
          { num: "+13.5h", label: "Half-hour offset (UTC+5:30)" },
          { num: "48°F", label: "Typical crisp December sunrise" },
          { num: "55 min", label: "Next morning's flight to Jaipur" }
        ],
        notice: "Notice why India is on a half-hour time zone: the entire country uses a single meridian running through Mirzapur rather than splitting into two zones."
      }
    ]
  },
  {
    id: "jaipur",
    title: "Jaipur",
    subtitle: "DEC 22 – 24 · JAI MAHAL PALACE",
    transit: "Air India · DEL → JAI (55 min)",
    stay: "Jai Mahal Palace (1745)",
    weather: "50–75°F · Clear desert winter",
    summary: "Meet Ami in Rajasthan's terracotta capital: hilltop Rajput citadels, wind-cooled palaces, painted bazaar gates, and a tuk-tuk street-food crawl.",
    cards: [
      {
        id: "jai-mahal",
        title: "Jai Mahal Palace",
        meta: "DEC 22 – 24 · 1745 PALACE · OUR STAY",
        isHotel: true,
        img: "https://imgstaticcontent.lbb.in/lbbnew/wp-content/uploads/sites/1/2018/01/03124159/020118_jaimahaljaipur.jpg",
        lead: "Our home base in Jaipur is a real 280-year-old Indo-Saracenic palace that served as the residence of three Prime Ministers of the princely state of Jaipur.",
        facts: [
          { num: "1745", label: "Original palace construction date" },
          { num: "18", label: "Acres of restored Mughal gardens" },
          { num: "Peacocks", label: "Roaming freely on the lawns at dusk" }
        ],
        notice: "Walk out into the terraced garden at sunset — the stepped pools and sandstone pavilions light up with warm lanterns across the lawn."
      },
      {
        id: "amber-fort",
        title: "Amber Fort & Mirror Hall",
        meta: "1592 · SHEESH MAHAL",
        img: "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/bdef8dfbad3d010338ce3996e2608cb7764e05cdbfe1f82afd5265931c6b2990.png",
        lead: "Rising above Maota Lake on a steep rocky ridge, Amber Fort blends fierce Rajput defense ramparts with palace rooms inlaid in colored glass, frescoes, and carved white marble.",
        facts: [
          { num: "1592", label: "Founded by Raja Man Singh I" },
          { num: "2 km", label: "Secret escape tunnel to Jaigarh Fort" },
          { num: "1", label: "Candle lights the entire Mirror Hall" }
        ],
        notice: "Inside the Sheesh Mahal (Palace of Mirrors), thousands of tiny convex Belgian glass mirrors were angled so a single flame reflected across the ceiling like a night sky."
      },
      {
        id: "hawa-mahal",
        title: "Hawa Mahal",
        meta: "953 WINDOWS · NATURAL AC",
        img: "https://accidentallywesanderson.com/wp-content/uploads/2026/03/Hawa-Mahal_Jaipur_01.jpg",
        lead: "Built in 1799 as a five-story pink sandstone screen overlooking Jaipur's main bazaar, the 'Palace of Winds' is only one room deep — engineered as a passive desert cooling machine.",
        facts: [
          { num: "953", label: "Carved jharokha lattice windows" },
          { num: "1876", label: "Year Jaipur was painted terracotta pink" },
          { num: "Venturi", label: "Physics effect accelerating cool breeze" }
        ],
        notice: "Each tiny lattice opening squeezes warm desert air through a narrow aperture, accelerating airflow and dropping interior temperatures without a watt of power."
      },
      {
        id: "city-palace",
        title: "City Palace & Peacock Gate",
        meta: "DEC 23 · PRITAM NIWAS CHOWK",
        img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjdQrrcwIy7DhbgvQU1axoqF0g_973s52SpW9K5YSKA5tp8ZMI6jqE7BiOX0C61uk_8ym4JVRZ5WBfEoUQFNNPy2FslQaV-jx4EI-lNdt0VTWybFR8-p-6ZmQnWxP0jVsAqB_FQheuV22E/s1600/DSCF4376.JPG",
        lead: "In the heart of the walled city, the royal complex is still partly home to Jaipur's former royal family — centered on an inner courtyard framed by four elaborate doorways representing the four seasons.",
        facts: [
          { num: "4", label: "Painted seasonal gates in the courtyard" },
          { num: "345 kg", label: "Weight of each giant sterling silver urn" },
          { num: "1727", label: "Jaipur founded as a grid-planned city" }
        ],
        notice: "Look for the two massive silver vessels in the Diwan-i-Khas — Guinness-recorded as the largest silver objects ever made, built to carry Ganges water to London in 1902."
      },
      {
        id: "bapu-bazaar",
        title: "Bapu Bazaar & Rickshaws",
        meta: "TUK-TUK & STREET FOOD CRAWL",
        img: "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/9e7f922f233eb9b6b46f4727c90c1a639e9248fd3ebcace7ada11e52e08aaa8d.jpg",
        lead: "Zipping through Jaipur's salmon-pink arcades in an auto-rickshaw puts you at street level with hand-block textile printers, camel-leather mojari shoemakers, brass workshops, and sizzling kachori stalls.",
        facts: [
          { num: "1876", label: "Law still preserves the Pink City facade" },
          { num: "300+", label: "Years of Sanganeri hand-block printing" },
          { num: "₹80", label: "Typical clay-cup Kulhad Lassi (~$0.85)" }
        ],
        notice: "Watch the shopfronts along Johari and Bapu Bazaar — every single building obeys Jaipur's uniform pink paint palette and white geometric borders."
      }
    ]
  },
  {
    id: "gunasvel",
    title: "Gunasvel & Surat",
    subtitle: "DEC 24 – 26 · CHRISTMAS IN GUJARAT",
    transit: "IndiGo JAI → STV + Vande Bharat Express",
    stay: "Patel Family Home, Gunasvel",
    weather: "61–86°F · Warm & sunny",
    summary: "Dada picks us up from Surat Airport in a 12-seater Urbania for Christmas with family in Gunasvel, before boarding India's fastest electric train south to Mumbai.",
    cards: [
      {
        id: "gunasvel-christmas",
        title: "Christmas in Gunasvel",
        meta: "DEC 25 · DADA, BA & FAMILY",
        img: "https://images.stockcake.com/public/c/1/8/c18614c9-1fcc-41c0-b3c2-084efde7cd75_large/traditional-indian-festival-stockcake.jpg",
        lead: "Halfway through the trip, we trade monument crowds for real village life in South Gujarat — spending Christmas Day with Dada, Ba, Hemant, and family around homemade winter feasts and endless chai.",
        facts: [
          { num: "Dec 25", label: "Full family day in Gunasvel" },
          { num: "12-seat", label: "Urbania van pickup from Surat Airport" },
          { num: "Kem cho", label: "Gujarati greeting ('How are you?')" }
        ],
        notice: "Listen to the shift from Hindi to Gujarati — a lyrical, warm language where 'Majama' means 'Doing great' and meals arrive in waves of tiny balanced dishes."
      },
      {
        id: "surat-superpower",
        title: "Surat's Hidden Superpower",
        meta: "DIAMONDS & WINTER FEASTS",
        img: "https://images.food52.com/kvFaO6LFKQC5liPuylOst8KiVoM=/66dd178d-7bf9-4e12-b48a-63449e3e6f17--2017-0418_how-to-make-an-indian-thali_julia-gartland_451.jpg",
        lead: "The bustling city next door to Gunasvel quietly powers two worlds: it cuts and polishes roughly 9 out of every 10 rough diamonds on Earth, and it's legendary across India for obsessive winter street food.",
        facts: [
          { num: "~90%", label: "World's rough diamonds polished here" },
          { num: "Dec–Jan", label: "Only window for authentic Undhiyu" },
          { num: "1600s", label: "Historic Mughal maritime trade port" }
        ],
        notice: "Ask about Undhiyu — a slow-cooked mix of winter purple yam, fresh green beans, baby eggplants, and spiced fenugreek dumplings traditionally buried upside-down in clay pots."
      },
      {
        id: "vande-bharat",
        title: "Vande Bharat Express",
        meta: "DEC 26 · 17:08 · SURAT → MUMBAI",
        img: "https://images.unsplash.com/photo-1777556368890-66d79835c4e0?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        lead: "Dada and Ba see us off at Surat Railway Station as we board Train 20902 — India's sleek, domestically engineered semi-high-speed electric train racing down the western coast into Mumbai Central.",
        facts: [
          { num: "263 km", label: "Surat (ST) to Mumbai Central (MMCT)" },
          { num: "3h 27m", label: "17:08 departure → 20:35 arrival" },
          { num: "160 km/h", label: "Design speed · 0–100 in 52 sec" }
        ],
        notice: "Unlike traditional locomotive-pulled Indian trains, Vande Bharat uses distributed electric traction along every car — giving it automatic sliding doors, panoramic windows, and rapid acceleration."
      }
    ]
  },
  {
    id: "mumbai",
    title: "Mumbai",
    subtitle: "DEC 26 – 30 · TAJ MAHAL TOWER · TAP + TO SHORTLIST",
    transit: "Vande Bharat Express · Arrives 20:35",
    stay: "The Taj Mahal Tower, Colaba",
    weather: "68–88°F · Warm coastal breeze",
    summary: "Four nights overlooking Mumbai Harbour and the Gateway of India, with Sunday's family party in Dadar and a curated menu of proposed Dec 27–29 outings to shortlist.",
    isShortlistable: true,
    cards: [
      {
        id: "taj-harbour",
        title: "The Taj Mahal Tower, Mumbai",
        meta: "DEC 26 – 30 · COLABA · OUR STAY",
        vibe: "History",
        isHotel: true,
        img: "https://cdn.audleytravel.com/1050/749/79/16026422-the-taj-mahal-palace--tower.webp",
        lead: "Our Colaba home base looks straight across Apollo Bunder to the 1924 Gateway of India and the wooden ferries bobbing across Mumbai Harbour — with Marine Drive's coastal seawall minutes away.",
        facts: [
          { num: "1903", label: "Taj Palace opened (first w/ electricity)" },
          { num: "1924", label: "Gateway of India arch completed" },
          { num: "4 Nights", label: "Confirmed stay · Dec 26–30" }
        ],
        notice: "Look at the Sea Lounge inside the heritage wing — it's an iconic harbour-view perch for afternoon tea and elevated Mumbai street snacks."
      },
      {
        id: "kusama",
        title: "Second Nature + Kusama Room",
        meta: "TUE DEC 29 · 3:30 PM · NMACC",
        vibe: "Art & Tech",
        img: "https://highmuseum-redesign.s3.amazonaws.com/uploads/2023/02/pumpkins-1480x1060-1024x733.jpg",
        lead: "Superblue's Asia debut spans four floors of the NMACC Art House in BKC with nine interactive digital worlds by teamLab, Random International, and Es Devlin — paired with Yayoi Kusama's Infinity Mirrored Room.",
        facts: [
          { num: "4 Floors", label: "Interactive light & sensor art" },
          { num: "₹450", label: "Combo ticket (~$4.90 USD)" },
          { num: "Closed Mon", label: "Open Tue Dec 29 · BKC drive" }
        ],
        notice: "Watch how the teamLab installations react in real time to where you walk and touch the walls — every visitor subtly alters the artwork for everyone else."
      },
      {
        id: "flamingos",
        title: "Thane Creek Flamingo Safari",
        meta: "WILDLIFE · AIROLI MANGROVES",
        vibe: "Wildlife",
        img: "https://res.cloudinary.com/roundglass/image/upload/w_1200,ar_16:9,c_fill,g_face,f_auto/v1584706969/roundglass/sustain/Thane-Creek-Flamingo-Sanctuary_Aseem_Kothiala2-copy_ozyqxh.jpg",
        lead: "Every December, tens of thousands of wild Lesser and Greater Flamingos migrate from Gujarat's Rann of Kutch right into the edge of Mumbai's urban skyline, turning the protected mangroves electric pink.",
        facts: [
          { num: "100k+", label: "Flamingos peak across the creek" },
          { num: "1,690 ha", label: "Protected mangrove sanctuary" },
          { num: "Tide-based", label: "Boat departures from Airoli jetty" }
        ],
        notice: "Flamingos aren't born pink — they get their vivid coral color from carotenoid pigments in the blue-green algae and brine shrimp thriving in Thane Creek's mudflats."
      },
      {
        id: "elephanta",
        title: "Elephanta Caves Speedboat",
        meta: "TUE DEC 29 · 9 AM · 6TH-C. BASALT",
        vibe: "History",
        img: "https://inditales.com/wp-content/uploads/2017/08/elephanta-trimurti-sculpture.jpg",
        lead: "Board a speedboat at Jetty 5 directly across from our hotel and cross Mumbai Harbour to an island where 6th-century sculptors hollowed out monumental temples straight from solid volcanic basalt.",
        facts: [
          { num: "1,500 yrs", label: "Carved from solid Deccan basalt" },
          { num: "6m", label: "Height of the 3-headed Trimurti" },
          { num: "Closed Mon", label: "120 stone stairs to the main hall" }
        ],
        notice: "Stand squarely in front of the 20-foot Trimurti sculpture — the three faces of Shiva shift in mood from fierce (left) to meditative (center) to serene (right)."
      },
      {
        id: "dharavi-dhobi",
        title: "Dharavi & Dhobi Ghat",
        meta: "MON OPTION W/ AMI · SINCE 1890",
        vibe: "Local Culture",
        img: "https://danandholly.com/wp-content/uploads/2021/01/Dhobi-Ghat-Outdoor-Laundry.jpg",
        lead: "Two sights that flip stereotypes upside down: Dharavi's $1B+ network of plastic-recycling, pottery, and leather workshops, plus Mahalaxmi Dhobi Ghat — the world's largest open-air laundry.",
        facts: [
          { num: "1890", label: "Year Dhobi Ghat opened" },
          { num: "731", label: "Open-air concrete washing pens" },
          { num: "No Photos", label: "Respectful privacy-first Dharavi walk" }
        ],
        notice: "Notice the skyline contrast from the Dhobi Ghat overlook — gleaming 60-story glass skyscrapers rising directly behind 135-year-old hand-washing troughs."
      },
      {
        id: "art-deco",
        title: "Oval Maidan Art Deco Walk",
        meta: "UNESCO · 2ND LARGEST IN WORLD",
        vibe: "Local Culture",
        img: "https://azureskyfollows.com/wp-content/uploads/2023/07/Artdeco-building-in-Bombay.jpeg",
        lead: "Mumbai quietly holds the second-largest ensemble of 1930s Art Deco buildings on Earth (trailing only Miami Beach) — lined up directly across from Oval Maidan's nonstop pickup cricket games.",
        facts: [
          { num: "#2", label: "Largest Art Deco collection globally" },
          { num: "22 Acres", label: "Oval Maidan open cricket green" },
          { num: "1930s", label: "Pastel cinemas & ocean-liner balconies" }
        ],
        notice: "Look up at the rounded balconies, sunburst grilles, and nautical porthole windows — 1930s Bombay architects fused Hollywood Deco with tropical monsoon shading."
      },
      {
        id: "kanheri",
        title: "Sanjay Gandhi National Park",
        meta: "WILDLIFE · FOREST INSIDE MEGACITY",
        vibe: "Wildlife",
        img: "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/b740a671d29aca6c29bd64ed82f87c4d0ff40cd85849201f6c83237152f61029.png",
        lead: "Few megacities on Earth have a 100-square-kilometer protected tropical forest right inside city limits — complete with shaded hill trails, deer, macaques, and 109 ancient rock-cut Kanheri Buddhist caves.",
        facts: [
          { num: "104 km²", label: "Protected forest inside Mumbai" },
          { num: "109", label: "Ancient basalt Kanheri caves" },
          { num: "1st C. BCE", label: "Earliest monastic carvings here" }
        ],
        notice: "Even in December's dry season, look for the ingenious 2,000-year-old rock-cut rainwater cisterns carved beside every cave entrance."
      },
      {
        id: "shivaji-park",
        title: "Family Party at Shivaji Park",
        meta: "SUN DEC 27 · 1–5 PM · DADAR",
        vibe: "Local Culture",
        img: "https://ministryofcurry.com/wp-content/uploads/2024/06/vada-pav-3.jpg",
        lead: "Sunday afternoon brings everyone together with Ami and Mumbai family at Tanatan in Dadar — steps from Shivaji Park, the storied open ground where Indian cricket legends grew up playing.",
        facts: [
          { num: "Sun Dec 27", label: "1:00 PM – 5:00 PM gathering" },
          { num: "Dadar", label: "Classic cultural heart of Mumbai" },
          { num: "Cricket", label: "Where Sachin Tendulkar trained" }
        ],
        notice: "Glance across Shivaji Park on the drive in — dozens of overlapping weekend cricket matches run simultaneously without anyone losing track of which ball is theirs."
      }
    ]
  },
  {
    id: "delhi-2",
    title: "New Delhi Finale",
    subtitle: "DEC 30 – JAN 1 · ANDAZ DELHI",
    transit: "IndiGo BOM → DEL · Delta DEL → CDG → SEA",
    stay: "Andaz Delhi, Aerocity",
    weather: "46–68°F · Cool New Year's Eve",
    summary: "Close out 2026 with a confirmed New Year's Eve morning visit to Project WHY in Govindpuri, then launch westward into 2027 via Paris back to Seattle.",
    cards: [
      {
        id: "andaz-delhi",
        title: "Andaz Delhi, Aerocity",
        meta: "DEC 30 – JAN 1 · AEROCITY · OUR STAY",
        isHotel: true,
        img: "https://static.prod.r53.tablethotels.com/media/hotels/slideshow_images_staged/large/1093527.jpg",
        lead: "Our final two nights are right next to Delhi Airport in Aerocity — a modern design hotel curated around 401 original artworks inspired by Delhi's history, craft, and street life.",
        facts: [
          { num: "401", label: "Unique Delhi-inspired artworks on site" },
          { num: "10 min", label: "Easy 2 AM transfer to Terminal 3" },
          { num: "Dec 30", label: "Afternoon arrival from Mumbai" }
        ],
        notice: "Each guest room features one of 401 distinct stories about Delhi — from traditional kite-flying in Old Delhi to modern architecture."
      },
      {
        id: "project-why",
        title: "Project WHY, Govindpuri",
        meta: "THU DEC 31 · 10:30 AM · CONFIRMED",
        img: "https://projectwhy.org/wp-content/themes/project-why-theme/assets/centre_govindpuri_main.webp",
        lead: "Founded in 1998 by Anouradha Bakshi under the Sri Ram Goburdhun Charitable Trust, Project WHY is a grassroots education initiative in South Delhi's Govindpuri and Kalkaji communities offering after-school tutoring, computer literacy, arts, and special-needs support.",
        facts: [
          { num: "1998", label: "Founded by Anouradha Bakshi" },
          { num: "10:30 AM", label: "Confirmed New Year's Eve visit" },
          { num: "Local-led", label: "Former students return as teachers" }
        ],
        notice: "Inspired by her father's parting words — 'Don't lose faith in India' — Project WHY grew from a single small room into multiple neighborhood centers powered by community educators."
      },
      {
        id: "time-machine-flight",
        title: "The 37.5-Hour New Year's Day",
        meta: "FRI JAN 1 · DEL → PARIS → SEATTLE",
        img: "https://pub-05c9f0425a0a4030ac9745e9d8ea887b.r2.dev/cities/mumbai/places/marine-drive-beach/cover-806fa229-a373-4ef9-9190-c5ef14d21660.jpg",
        lead: "Because we fly west against Earth's rotation, we take off from Delhi at 5:10 AM on January 1, stop in Paris, travel roughly 23 hours, and still touch down in Seattle at 3:15 PM on January 1.",
        facts: [
          { num: "37.5h", label: "Total length of our Jan 1, 2027" },
          { num: "CDG", label: "3-hour midday layover in Paris" },
          { num: "3:15 PM", label: "Same-day touchdown at Sea-Tac" }
        ],
        notice: "Flying westward lets you watch an extra-long winter daylight stretch across Europe, Greenland, and northern Canada before landing home."
      }
    ]
  }
];

const FOODS = [
  {
    name: "Chole Bhature",
    phonetic: "CHOH-lay buh-TOO-ray",
    city: "Delhi",
    spice: "Medium-Spicy",
    img: "https://images.squarespace-cdn.com/content/v1/578753d7d482e9c3a909de40/6ac175fa-114a-4d12-bfe5-646c50e9b646/4832483B-A5AA-43E3-9350-EB38158550A8.jpg",
    desc: "Puffed golden fried bread torn apart and dipped into rich, dark spiced chickpea curry with pickled onions and lime.",
    story: "Delhi's undisputed Sunday morning ritual — best eaten seconds after the bread puffs up like a hot-air balloon."
  },
  {
    name: "Pyaaz Kachori",
    phonetic: "pyaaz kuh-CHOR-ee",
    city: "Jaipur",
    spice: "Spicy",
    img: "https://simplytadka.com/wp-content/uploads/2023/05/pyaaz-kachori-2.jpg",
    desc: "Shatteringly crisp layered pastry packed with caramelized onions, toasted fennel, coriander, and tamarind chutney.",
    story: "Born in Rajasthan's royal kitchens as a travel-friendly snack — Jaipur locals line up early before batches sell out."
  },
  {
    name: "Kulhad Lassi",
    phonetic: "KOOL-hud LUS-see",
    city: "Jaipur",
    spice: "Zero Spice · Sweet",
    img: "https://images.pexels.com/photos/6808666/pexels-photo-6808666.jpeg?auto=compress&w=1260&h=750&dpr=1",
    desc: "Thick, cold hand-churned sweet yogurt crowned with rich cream and served in an unglazed terracotta clay cup.",
    story: "The porous baked clay cools the lassi naturally, adds an earthy aroma, and returns cleanly to soil afterward."
  },
  {
    name: "Surti Undhiyu",
    phonetic: "SOOR-tee oon-DHEE-yoo",
    city: "Gujarat",
    spice: "Mild-Medium",
    img: "https://images.squarespace-cdn.com/content/v1/578753d7d482e9c3a909de40/1737125413944-IK0ORNB76FWJSUNPXBZ9/Undhiyu%2Bsoam%2B%25281%2529.jpg?format=2500w",
    desc: "South Gujarat's prized winter medley of purple yam, green beans, baby eggplants, and spiced fenugreek dumplings cooked with green garlic.",
    story: "Named after 'undhu' (upside-down) because villagers buried sealed clay pots upside-down under glowing embers. Only made in winter — December is peak season."
  },
  {
    name: "Surti Locho & Khaman",
    phonetic: "SOOR-tee LOH-choh",
    city: "Gujarat",
    spice: "Mild",
    img: "https://images.squarespace-cdn.com/content/v1/578753d7d482e9c3a909de40/1693287800912-EVL4X186T4G4R590NPME/53908858.jpg?format=1500w",
    desc: "Velvety steamed chickpea-flour snack finished with butter, green chutney, tangy spice dust, and crunchy sev — paired with airy yellow khaman.",
    story: "'Locho' literally means 'mistake' in Gujarati — invented when a Surat cook accidentally over-watered dhokla batter and created a citywide obsession."
  },
  {
    name: "Mumbai Vada Pav",
    phonetic: "VUH-dah pahv",
    city: "Mumbai",
    spice: "Spicy",
    img: "https://ministryofcurry.com/wp-content/uploads/2024/06/vada-pav-3.jpg",
    desc: "A crispy spiced potato fritter tucked inside a soft buttered roll with fiery dry red garlic-peanut chutney.",
    story: "Created outside Dadar station in 1966 for rushing commuters — at ₹20 (~$0.22), it remains the great equalizer of Mumbai."
  },
  {
    name: "Pav Bhaji",
    phonetic: "pahv BHAH-jee",
    city: "Mumbai",
    spice: "Medium",
    img: "https://www.ruchikrandhap.com/wp-content/uploads/2018/04/Pav-Bhaji-2-1.jpg",
    desc: "Rich, buttery mashed spiced vegetables seared on a huge flat iron griddle and scooped up with griddled rolls, crisp onion, and lime.",
    story: "Invented in the 1850s as a fast, hot midnight meal for Bombay's cotton-mill workers during the American Civil War cotton boom."
  },
  {
    name: "Pani Puri",
    phonetic: "PAH-nee POO-ree",
    city: "Mumbai",
    spice: "Medium-Spicy",
    img: "https://images.pexels.com/photos/34270741/pexels-photo-34270741/free-photo-of-delicious-indian-street-food-pani-puri.jpeg",
    desc: "Paper-thin hollow crisp shells cracked open, filled with potato and chickpeas, and dipped in cold mint-cilantro-tamarind water.",
    story: "One rule: eat the entire sphere in a single bite so the crunch and tangy mint rush hit all at once. Stick to sit-down spots using filtered water."
  },
  {
    name: "Cutting Chai",
    phonetic: "KUT-ting chye",
    city: "Mumbai",
    spice: "Warm Ginger",
    img: "https://images.pexels.com/photos/36662612/pexels-photo-36662612/free-photo-of-traditional-clay-cup-masala-chai-street-vendor.jpeg?auto=compress&w=1260&h=750&dpr=1",
    desc: "Half a small glass of bold, intensely brewed black tea simmered with crushed fresh ginger, green cardamom, and milk.",
    story: "'Cutting' refers to splitting one cup into two brisk half-glasses — Mumbai's all-day excuse to pause and talk."
  }
];

const PHRASES = {
  hindi: [
    { word: "Namaste", phonetic: "nuh-mus-TAY", meaning: "Hello / Respectful greeting", lang: "hi-IN" },
    { word: "Shukriya", phonetic: "shook-REE-yah", meaning: "Thank you", lang: "hi-IN" },
    { word: "Bahut badhiya", phonetic: "buh-HOOT buh-DEE-yah", meaning: "Really great / Awesome", lang: "hi-IN" },
    { word: "Kam teekha, please", phonetic: "kum TEE-khah", meaning: "Less spicy, please", lang: "hi-IN" },
    { word: "Kitna hua?", phonetic: "KIT-nah HOO-ah", meaning: "How much is it? (Bazaars)", lang: "hi-IN" },
    { word: "Chalo", phonetic: "chuh-LOH", meaning: "Let's go", lang: "hi-IN" }
  ],
  gujarati: [
    { word: "Kem cho?", phonetic: "kem CHOH", meaning: "How are you? (Gunasvel essential)", lang: "gu-IN" },
    { word: "Majama", phonetic: "muh-JAH-mah", meaning: "Doing great / All good", lang: "gu-IN" },
    { word: "Jai Shri Krishna", phonetic: "jye shree KRISH-nah", meaning: "Warm greeting for Dada & Ba", lang: "gu-IN" },
    { word: "Aabhar", phonetic: "aa-BHAAR", meaning: "Thank you", lang: "gu-IN" },
    { word: "Bahu saras", phonetic: "buh-HOO suh-RUS", meaning: "So good / Delicious", lang: "gu-IN" },
    { word: "Pani aapo ne", phonetic: "PAH-nee AH-poh nay", meaning: "May I have some water?", lang: "gu-IN" }
  ]
};

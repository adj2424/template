import type { Photo, Restaurant } from "./types";

/**
 * The restaurant config. Hearth & Elm is fictional: the name, address, phone
 * number, people and reviews are made up for the demo site. To re-skin the
 * site for a prospect, change this file and the photos in /public/images.
 */

const photo = (
  file: string,
  alt: string,
  width = 1800,
  height = 1200,
): Photo => ({ src: `/images/${file}`, alt, width, height });

const photos = {
  hero: photo(
    "hero-dining-room.jpg",
    "Candlelit wooden tables in a warm dining room with tall windows",
    2400,
    1350,
  ),
  daylight: photo(
    "interior-daylight.jpg",
    "Bright dining room with wooden chairs, plants and afternoon light",
  ),
  evening: photo(
    "interior-evening.jpg",
    "Back dining room in the evening, lit by wall lanterns and set with white roses",
  ),
  cod: photo(
    "dish-cod.jpg",
    "Roasted cod with clams in a saffron broth, with a glass of white wine",
  ),
  bass: photo(
    "dish-bass.jpg",
    "Crispy-skinned sea bass with asparagus, roasted tomatoes and chorizo",
  ),
  duck: photo(
    "dish-duck.jpg",
    "Jus being poured over sliced duck breast with a golden potato fondant",
  ),
  shared: photo(
    "dish-shared-plates.jpg",
    "Shared plates on a wooden table: roast chicken, hasselback potato, greens and a parmesan salad",
  ),
  dessert: photo(
    "dish-dessert.jpg",
    "Strawberry and rhubarb dessert with sweet cream, crumble and herb sorbet",
  ),
  chef: photo(
    "chef-plating.jpg",
    "Chef's hands finishing a small dish with tweezers and fresh dill",
    1200,
    1500,
  ),
  bar: photo(
    "bar.jpg",
    "Bar counter under warm hanging bulbs, with stools and shelves of bottles",
  ),
  cocktail: photo(
    "cocktail.jpg",
    "A martini on a dark wooden bar top",
    1200,
    1500,
  ),
};

export const restaurant: Restaurant = {
  name: "Hearth & Elm",
  tagline: "A seasonal neighborhood kitchen",
  description:
    "Hearth & Elm is a neighborhood restaurant cooking seasonal New American food over a wood fire, with natural wines, classic cocktails and a back room for private events.",
  cuisine: "New American",
  priceRange: "$$",

  intro: {
    heading: "Dinner like you're among friends",
    body: "We cook what our farmers bring us that week, over oak and a little cast iron. Pull up a chair at the bar, bring the whole family on Sunday, or settle in for a long dinner. Whatever you're here for, we'll take care of you.",
  },

  story: {
    heading: "Our story",
    paragraphs: [
      "Hearth & Elm opened in 2019 in a corner storefront that had been a hardware store for forty years. We kept the old shelving and the tall windows, built a wood-fired hearth where the paint counter used to be, and started cooking for our neighbors.",
      "Our menu changes with the seasons and often with the week. We buy from a handful of farms within a couple of hours of the city, bake our bread every morning, and make almost everything in-house, from the butter to the bitters.",
      "We're a neighborhood place first. That means the same faces behind the bar, a kids' menu that isn't an afterthought, and a staff that remembers how you like your martini.",
    ],
  },

  people: [
    {
      name: "Maya Okafor",
      role: "Chef & co-owner",
      bio: "Maya cooked in restaurants on both coasts before coming home to open Hearth & Elm. She runs the kitchen, the hearth and most of the farm phone calls.",
    },
    {
      name: "Daniel Reyes",
      role: "General manager & co-owner",
      bio: "Daniel looks after the dining room, the wine list and our private events. If your evening went smoothly, he probably had something to do with it.",
    },
  ],

  address: {
    street: "418 Elm Street",
    city: "Portland",
    region: "OR",
    postalCode: "97214",
    country: "US",
  },
  mapQuery: "418 Elm Street, Portland, OR 97214",
  phone: "(503) 555-0142",
  phoneHref: "+15035550142",
  email: "hello@hearthandelm.example",

  hours: [
    { day: "Monday", periods: [] },
    { day: "Tuesday", periods: [{ opens: "17:00", closes: "22:00" }] },
    { day: "Wednesday", periods: [{ opens: "17:00", closes: "22:00" }] },
    { day: "Thursday", periods: [{ opens: "17:00", closes: "22:00" }] },
    { day: "Friday", periods: [{ opens: "17:00", closes: "23:00" }] },
    { day: "Saturday", periods: [{ opens: "17:00", closes: "23:00" }] },
    {
      day: "Sunday",
      periods: [
        { opens: "10:00", closes: "14:00", label: "Brunch" },
        { opens: "17:00", closes: "21:00", label: "Dinner" },
      ],
    },
  ],
  hoursNote:
    "Walk-ins welcome. The bar serves the full menu, and we keep it first-come, first-served.",

  visitNotes: [
    {
      title: "Parking",
      body: "Free street parking on Elm and 12th after 6 pm. There's a paid lot half a block north, and bike racks right out front.",
    },
    {
      title: "Accessibility",
      body: "Our entrance, dining room and restroom are step-free and wheelchair accessible. Let us know if you need anything when you arrive.",
    },
    {
      title: "Kids & dogs",
      body: "Kids are always welcome, with high chairs and a kids' menu. Well-behaved dogs are welcome on the patio.",
    },
  ],

  menuNote:
    "Our menu changes with the seasons. Tell your server about any allergies and we'll do our best to look after you.",
  menuFootnote:
    "A 20% service charge is added to every bill and shared by the whole team, kitchen included. Menu items and prices change with the seasons.",
  menu: [
    {
      id: "snacks",
      title: "Snacks",
      items: [
        {
          name: "Hearth bread & cultured butter",
          description: "Naturally leavened loaf baked every morning, sea salt",
          price: 700,
          tags: ["v"],
        },
        {
          name: "Marinated olives",
          description: "Orange peel, fennel seed, chili",
          price: 600,
          tags: ["vg", "gf"],
        },
        {
          name: "Deviled eggs",
          description: "Smoked paprika, crispy shallot, chive",
          price: 900,
          tags: ["v", "gf"],
        },
        {
          name: "Crispy potatoes",
          description: "Garlic aioli, rosemary salt",
          price: 900,
          tags: ["v", "gf"],
        },
      ],
    },
    {
      id: "small-plates",
      title: "Small plates",
      note: "Great for sharing. We suggest two or three for the table.",
      items: [
        {
          name: "Little gem salad",
          description: "Shaved parmesan, anchovy dressing, garlic crumbs",
          price: 1400,
        },
        {
          name: "Charred carrots",
          description: "Whipped feta, hot honey, pistachio dukkah",
          price: 1300,
          tags: ["v", "gf", "spicy"],
        },
        {
          name: "Burrata",
          description: "Roasted grapes, aged balsamic, grilled bread",
          price: 1600,
          tags: ["v"],
        },
        {
          name: "Beef tartare",
          description: "Cured egg yolk, capers, smoked mustard, potato chips",
          price: 1800,
          tags: ["gf"],
        },
        {
          name: "Wood-fired mussels",
          description: "Nduja butter, white wine, lemon, grilled bread",
          price: 1900,
          tags: ["spicy"],
        },
      ],
    },
    {
      id: "mains",
      title: "Mains",
      items: [
        {
          name: "Roasted cod",
          description: "Littleneck clams, saffron broth, sea beans, chive",
          price: 3200,
          tags: ["gf"],
          featured: true,
          photo: photos.cod,
        },
        {
          name: "Crispy sea bass",
          description: "Asparagus, blistered tomatoes, chorizo, salsa verde",
          price: 3400,
          tags: ["gf"],
          featured: true,
          photo: photos.bass,
        },
        {
          name: "Dry-aged duck breast",
          description: "Potato fondant, poached pear, duck jus",
          price: 3800,
          tags: ["gf"],
          featured: true,
          photo: photos.duck,
        },
        {
          name: "Hearth-roasted half chicken",
          description: "Almond salsa, herb salad, roasting juices",
          price: 2900,
          tags: ["gf"],
          featured: true,
          photo: photos.shared,
        },
        {
          name: "Wild mushroom risotto",
          description: "Aged parmesan, brown butter, crispy sage",
          price: 2600,
          tags: ["v", "gf"],
        },
        {
          name: "Elm burger",
          description: "Dry-aged beef, aged cheddar, onion jam, fries",
          price: 2200,
        },
      ],
    },
    {
      id: "sides",
      title: "Sides",
      items: [
        {
          name: "Hasselback potato",
          description: "Brown butter, chives",
          price: 900,
          tags: ["v", "gf"],
        },
        {
          name: "Charred broccolini",
          description: "Garlic, chili, lemon",
          price: 900,
          tags: ["vg", "gf", "spicy"],
        },
        {
          name: "Market greens",
          description: "Shallot vinaigrette, herbs",
          price: 800,
          tags: ["vg", "gf"],
        },
      ],
    },
    {
      id: "desserts",
      title: "Desserts",
      items: [
        {
          name: "Strawberry & rhubarb",
          description: "Sweet cream, oat crumble, lemon verbena sorbet",
          price: 1200,
          tags: ["v"],
          featured: true,
          photo: photos.dessert,
        },
        {
          name: "Dark chocolate pot de crème",
          description: "Olive oil, flaky salt, whipped cream",
          price: 1100,
          tags: ["v", "gf"],
        },
        {
          name: "Seasonal sorbet",
          description: "Ask your server for today's flavors",
          price: 800,
          tags: ["vg", "gf"],
        },
      ],
    },
    {
      id: "drinks",
      title: "Cocktails & drinks",
      note: "Ask about our wine list: mostly small, natural producers from the Pacific Northwest and beyond.",
      items: [
        {
          name: "Elm Street martini",
          description: "Gin or vodka, dry vermouth, lemon twist or olive",
          price: 1500,
        },
        {
          name: "Hearth old fashioned",
          description: "Rye, smoked maple, orange bitters",
          price: 1500,
        },
        {
          name: "Garden spritz",
          description: "Aperitivo, rhubarb, sparkling wine",
          price: 1300,
        },
        {
          name: "Spicy margarita",
          description: "Tequila, jalapeño, lime, chili salt",
          price: 1400,
          tags: ["spicy"],
        },
        {
          name: "House sodas",
          description: "Ginger-lime, rhubarb, or blackberry-sage (no alcohol)",
          price: 600,
          tags: ["vg"],
        },
      ],
    },
  ],

  reviews: [
    {
      quote:
        "Our go-to for birthdays and bad days alike. The roast chicken is the best in the neighborhood, and the staff treat you like a regular from your first visit.",
      author: "Priya S.",
      context: "Neighbor and regular",
    },
    {
      quote:
        "We booked the back room for my parents' anniversary. Daniel planned every detail with us and the family-style menu was perfect for 24 people.",
      author: "Marcus T.",
      context: "Private event guest",
    },
    {
      quote:
        "Sunday brunch at the bar with a spritz and the crispy potatoes is my favorite tradition. Cozy, unfussy, and the food is really, really good.",
      author: "Elena R.",
      context: "Brunch regular",
    },
  ],

  photos: {
    hero: photos.hero,
    intro: photos.daylight,
    chef: photos.chef,
    gallery: [
      photos.daylight,
      photos.shared,
      photos.bar,
      photos.cocktail,
      photos.evening,
      photos.dessert,
    ],
    pages: {
      menu: photos.cod,
      about: photos.chef,
      events: photos.evening,
      visit: photos.daylight,
    },
  },
  galleryIntro:
    "Candlelit tables, a busy bar and a kitchen you can watch from your seat.",

  events: {
    intro:
      "From rehearsal dinners to team celebrations, we host private and semi-private events for 10 to 60 guests. Tell us what you have in mind and we'll put together a menu and a plan.",
    spaces: [
      {
        name: "The Back Room",
        capacity: "Up to 30 seated, 45 standing",
        description:
          "Our private dining room, with lantern light and its own entrance from the garden. Ideal for birthdays, rehearsal dinners and family celebrations.",
        photo: photos.evening,
      },
      {
        name: "The Bar",
        capacity: "Up to 20 seated, 60 standing",
        description:
          "Take over the bar for a cocktail party or an after-work celebration, with passed snacks and a custom drinks menu from our bartenders.",
        photo: photos.bar,
      },
    ],
    packages: [
      {
        name: "Cocktail party",
        pricePerGuest: 5500,
        description: "Two hours of passed snacks and small plates.",
        includes: [
          "Six passed snacks and small plates",
          "One signature cocktail",
          "Dedicated bartender",
        ],
      },
      {
        name: "Family-style dinner",
        pricePerGuest: 7500,
        description: "Our most popular option: shared plates for the table.",
        includes: [
          "Three courses served family-style",
          "Bread, snacks and sides for the table",
          "Custom printed menus",
        ],
      },
      {
        name: "Chef's tasting",
        pricePerGuest: 9500,
        description: "A five-course seasonal menu planned with Chef Maya.",
        includes: [
          "Five courses with a planning call",
          "Optional wine pairing",
          "Welcome drink on arrival",
        ],
      },
    ],
    eventTypes: [
      "Birthday",
      "Rehearsal dinner",
      "Anniversary",
      "Work event",
      "Holiday party",
      "Something else",
    ],
    maxGuests: 60,
  },

  colors: {
    background: "#FAF6EE",
    foreground: "#1F2A24",
    card: "#FFFDF8",
    muted: "#F1EADC",
    mutedForeground: "#4F564F",
    border: "#E0D6C2",
    primary: "#2F4A3A",
    onPrimary: "#FFFFFF",
    accent: "#A8481F",
    onAccent: "#FFFFFF",
  },

  demoCredit: {
    name: "Your Studio",
    href: "mailto:hello@example.com",
  },
};

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "dhurandhar",
    title: "Dhurandhar",
    category: "Movie Poster",
    image: "/assets/dhurandhar.jpg",
    description:
      "Cinematic movie poster design for Dhurandhar — dark dramatic B&W aesthetic with bold red accent typography.",
    tags: ["Poster", "Cinematic", "Typography"],
  },
  {
    id: "toxic",
    title: "Toxic",
    category: "Movie Poster",
    image: "/assets/toxic.jpg",
    description:
      "High-octane action movie poster for Toxic — explosive visual energy with premium motion design.",
    tags: ["Poster", "Action", "Visual Effects"],
  },
  {
    id: "rolls-royce",
    title: "Rolls Royce Wraith",
    category: "Luxury Brand Ad",
    image: "/assets/rolls-royce.jpg",
    description:
      "Premium luxury automobile advertisement campaign for Rolls Royce Wraith — elegance redefined.",
    tags: ["Advertising", "Luxury", "Automotive"],
  },
  {
    id: "fashion-sale",
    title: "Mega Fashion Sale",
    category: "Campaign Design",
    image: "/assets/fashion-sale.jpg",
    description:
      "Bold promotional campaign design for a mega fashion sale event — vibrant, eye-catching, conversion-focused.",
    tags: ["Campaign", "Fashion", "E-Commerce"],
  },
  {
    id: "wedding-design",
    title: "Indian Wedding Design",
    category: "Event Branding",
    image: "/assets/wedding-design.jpg",
    description:
      "Ornate Indian wedding invitation and branding design — rich cultural aesthetics with modern elegance.",
    tags: ["Wedding", "Branding", "Cultural"],
  },
  {
    id: "jaybuck-coffee",
    title: "Jaybuck Coffee",
    category: "Logo & Brand Identity",
    image: "/assets/jaybuck-coffee.jpg",
    description:
      "Complete brand identity creation for Jaybuck Coffee — minimalist logo with warm premium character.",
    tags: ["Logo", "Identity", "Café"],
  },
  {
    id: "wedding-collage",
    title: "Wedding Floral Collage",
    category: "Wedding Design",
    image: "/assets/wedding-collage.jpg",
    description:
      "Romantic wedding collage design with floral motifs — soft luxury meets timeless celebration.",
    tags: ["Wedding", "Floral", "Collage"],
  },
];

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    icon: "✦",
    title: "Graphic Design",
    description:
      "Brand identities, posters, social media creatives, and print materials crafted with cinematic precision.",
  },
  {
    icon: "◈",
    title: "AI-Powered Creatives",
    description:
      "Cutting-edge AI art, generative visuals, and AI-enhanced campaigns that push creative boundaries.",
  },
  {
    icon: "◉",
    title: "Social Media Design",
    description:
      "Scroll-stopping social media creatives, post designs, and campaign visuals that grow your brand.",
  },
  {
    icon: "⬡",
    title: "Logo & Brand Identity",
    description:
      "Complete visual systems — logos, typography, color palettes — built to last and scale.",
  },
  {
    icon: "◇",
    title: "Movie/Event Posters",
    description:
      "Cinematic movie and event poster designs with dramatic visual impact and premium production value.",
  },
  {
    icon: "△",
    title: "Wedding Album Design",
    description:
      "Elegant, timeless wedding album layouts and designs that preserve your most precious memories beautifully.",
  },
];

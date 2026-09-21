/* ============================================================
   ALL WEBSITE CONTENT LIVES IN THIS ONE FILE.
   Change a phone number, a price, a room, a review here and it
   updates on every page. No need to touch the components.
   ============================================================ */

import villa from "@/assets/villa.jpeg";
import villa2 from "@/assets/villa2.jpeg";
import roomAc from "@/assets/room-ac.jpg";
import roomNonAc from "@/assets/room-non-ac.jpg";
import ruwan from "@/assets/ruwan.jpeg";
import sri from "@/assets/sri.jpeg";
import nuwara from "@/assets/nuwara.jpeg";
import mihin from "@/assets/mihin.jpeg";

/* Images are exported so pages can reuse them.
   To add your own photo: drop it in src/assets/ then
   import it at the top of this file, like the four above. */
export const images = { villa, villa2, roomAc, roomNonAc, ruwan, sri, nuwara, mihin };

/* ---------- Business details ---------- */
export const site = {
  name: "SeeNaaLee Villa",
  tagline: "Where Sri Lankan charm meets modern comfort",
  shortAbout:
    "A family-run villa in Anuradhapura, surrounded by paddy fields and a short drive from the sacred city.",
  phoneDisplay: "+94 76 013 0230",
  phoneHref: "tel:+94760130230",
  whatsapp: "94760130230", // digits only, no + and no spaces
  email: "info@seenaaleevilla.com",
  website: "https://seenaaleevilla.com",
  facebook: "https://www.facebook.com",
  instagram: "https://www.instagram.com",
  address: {
    line1: "No. 11, Nuwarawewa Watta",
    line2: "Jaffna Junction",
    line3: "Anuradhapura, Sri Lanka",
  },
  mapsLink:
    "https://www.google.com/maps/place/SEENAALEE+VILLA/@8.3575606,80.4130648,17z",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.5!2d80.4130648!3d8.3575606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afcf527f18aa735%3A0xe363eb9d7e4fd21a!2sSEENAALEE%20VILLA!5e0!3m2!1sen!2slk!4v1699999999999!5m2!1sen!2slk",
  checkIn: "2:00 PM",
  checkOut: "11:00 AM",
};

/* ---------- Top navigation ---------- */
export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Rooms", to: "/rooms" },
  { label: "Gallery", to: "/gallery" },
  { label: "Experiences", to: "/experiences" },
  { label: "Contact", to: "/contact" },
];

/* ---------- Rooms ----------
   price is per night in Sri Lankan rupees. */
export type Room = {
  slug: string;
  name: string;
  price: number;
  guests: number;
  ac: boolean;
  hotWater: boolean;
  image: string;
  blurb: string;
  features: string[];
};

export const rooms: Room[] = [
  {
    slug: "ac-double",
    name: "A/C Double Room",
    price: 5000,
    guests: 3,
    ac: true,
    hotWater: true,
    image: roomAc,
    blurb: "Air-conditioned comfort with a garden-facing window.",
    features: ["Double bed", "Air conditioning", "Hot water", "Free Wi-Fi", "Private bathroom"],
  },
  {
    slug: "ac-family",
    name: "A/C Family Room",
    price: 6000,
    guests: 5,
    ac: true,
    hotWater: true,
    image: roomAc,
    blurb: "Our largest room, made for families travelling together.",
    features: ["Double + single beds", "Air conditioning", "Hot water", "Free Wi-Fi", "Extra seating"],
  },
  {
    slug: "single",
    name: "Non A/C Single Room",
    price: 2500,
    guests: 2,
    ac: false,
    hotWater: false,
    image: roomNonAc,
    blurb: "Simple and quiet, ideal for a solo traveller.",
    features: ["Single bed", "Ceiling fan", "Free Wi-Fi", "Private bathroom"],
  },
  {
    slug: "double",
    name: "Non A/C Double Room",
    price: 3000,
    guests: 3,
    ac: false,
    hotWater: false,
    image: roomNonAc,
    blurb: "A breezy fan room with space for a third guest.",
    features: ["Double bed", "Ceiling fan", "Free Wi-Fi", "Private bathroom"],
  },
  {
    slug: "triple",
    name: "Non A/C Triple Room",
    price: 3500,
    guests: 4,
    ac: false,
    hotWater: false,
    image: roomNonAc,
    blurb: "Three beds, plenty of floor space, easy on the budget.",
    features: ["Three beds", "Ceiling fan", "Free Wi-Fi", "Private bathroom"],
  },
  {
    slug: "quadruple",
    name: "Non A/C Quadruple Room",
    price: 4500,
    guests: 5,
    ac: false,
    hotWater: false,
    image: roomNonAc,
    blurb: "Room for a small group without splitting up.",
    features: ["Four beds", "Ceiling fan", "Free Wi-Fi", "Private bathroom"],
  },
];

/* ---------- What we promise guests (home + about) ---------- */
export const promises = [
  {
    icon: "leaf",
    title: "Paddy field views",
    text: "Open green fields on three sides and birdsong instead of traffic.",
  },
  {
    icon: "heart",
    title: "Family hospitality",
    text: "The owners live on site and look after every guest personally.",
  },
  {
    icon: "utensils",
    title: "Home-cooked meals",
    text: "Sri Lankan rice and curry prepared fresh, on request.",
  },
  {
    icon: "map",
    title: "Close to the sacred city",
    text: "Ruwanwelisaya, Thuparamaya and Jethawanaramaya are minutes away.",
  },
];

/* ---------- Small facts strip under the promise band ---------- */
export const highlights = [
  "Free Wi-Fi",
  "Free private parking",
  "Hot water in A/C rooms",
  "Airport & station pickup",
  "Tuk-tuk tours arranged",
];

/* ---------- Guest reviews ---------- */
export const testimonials = [
  {
    quote:
      "The staff treated us like family from the moment we arrived. The personalised service made our stay unforgettable.",
    name: "B. S. Fernando",
    role: "Stayed with family",
  },
  {
    quote:
      "Waking up to paddy fields and a home-cooked breakfast was the best part of our trip to Anuradhapura.",
    name: "Miriam K.",
    role: "Travelled from Germany",
  },
  {
    quote:
      "Clean rooms, fair prices and a host who arranged our bicycles and tuk-tuk to the ruins without any fuss.",
    name: "Dinuka P.",
    role: "Weekend visitor",
  },
];

/* ---------- Services / facilities ---------- */
export const services = [
  {
    icon: "bed",
    title: "Comfortable rooms",
    text: "Six rooms, with and without air conditioning, for every budget.",
  },
  {
    icon: "utensils",
    title: "Meals on request",
    text: "Breakfast, rice and curry dinners, and fresh king coconut.",
  },
  {
    icon: "car",
    title: "Transport & pickup",
    text: "Pickup from Anuradhapura station or the airport, arranged in advance.",
  },
  {
    icon: "compass",
    title: "Guided sightseeing",
    text: "Trusted drivers and guides for the ancient city and Mihintale.",
  },
  {
    icon: "wifi",
    title: "Work-friendly stay",
    text: "Reliable Wi-Fi, quiet corners and a long-stay rate if you need one.",
  },
];

/* ---------- Gallery ---------- */
export const gallery = [
  { src: villa, caption: "The villa at dusk" },
  { src: roomAc, caption: "A/C double room" },
  { src: roomNonAc, caption: "Fan room" },
  { src: villa2, caption: "Front entrance and parking" },
];

/* ---------- Things to do nearby ---------- */
export const experiences = [
  {
    title: "Ruwanwelisaya",
    distance: "10 minutes by tuk-tuk",
    text: "The great white stupa built by King Dutugemunu, best seen at sunrise when the crowds are thin.",
    image: ruwan,
  },
  {
    title: "Sri Maha Bodhi",
    distance: "12 minutes by tuk-tuk",
    text: "The sacred fig grown from a cutting of the tree the Buddha sat under. Wear white and cover your shoulders.",
    image: sri,
  },
  {
    title: "Nuwara Wewa",
    distance: "5 minutes on foot",
    text: "The tank right on our doorstep. Walk the bund in the evening and watch the fishermen come in.",
    image: nuwara,
  },
  {
    title: "Mihintale",
    distance: "25 minutes by car",
    text: "1,840 granite steps to the hilltop where Buddhism first reached the island. Go early, before the heat.",
    image: mihin,
  },
];

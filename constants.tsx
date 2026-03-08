import {
  navlinks,
  reviews,
  faq,
  Social,
  bg,
  aboutcard,
  listings,
  realtorcard,
  stat,
} from "./type";
import { FaHome } from "react-icons/fa";
import { benefit } from "./type";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGem } from "react-icons/fa6";
import { FaChartSimple } from "react-icons/fa6";
import { FaGlobeAmericas } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { FaSmile } from "react-icons/fa";
import { FaAward } from "react-icons/fa6";

export const navdata: navlinks[] = [
  {
    id: 1,
    href: "/",
    title: "Home",
  },
  {
    id: 2,
    href: "/about",
    title: "About",
  },
  {
    id: 3,
    href: "/properties",
    title: "Properties",
  },
  {
    id: 4,
    href: "/contact",
    title: "Contact",
  },
];

export const visionbg: bg = {
  backgroundImage: "url('/vision.webp')",
  backgroundPosition: "center center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
};
export const categorybg: bg = {
  backgroundImage: "url('/categories.webp')",
  backgroundPosition: "center center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
};
export const statbg: bg = {
  backgroundImage: "url('/stat.webp')",
  backgroundPosition: "center bottom",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
};

export const overlay: bg = {
  backgroundImage: "url('/overlay.png')",
  backgroundRepeat: "repeat",
};

export const testimonial: reviews[] = [
  {
    id: 1,
    content:
      "Working with Aurelia Estates was a seamless experience from consultation to closing. Their market insight and attention to detail gave us complete confidence throughout the process. Every stage was handled with professionalism, clarity, and discretion.",
    name: "— Daniel R., Private Investor",
  },
  {
    id: 2,
    content:
      "The team demonstrated a clear understanding of both the property and our long-term goals. Communication was consistent, transparent, and thoughtfully managed at every step. The transaction felt efficient, structured, and entirely well-executed.",
    name: "— Sophia M., International Buyer",
  },
  {
    id: 3,
    content:
      "From the initial discussion to final negotiations, the process was managed with precision and care. We appreciated their strategic guidance and measured approach to every decision. The outcome reflected both expertise and genuine commitment.",
    name: "— Michael T., Property Seller",
  },
  {
    id: 4,
    content:
      "Aurelia Estates combined refined service with strong market positioning throughout our engagement. Each detail was handled with intention, ensuring a smooth and discreet transaction. Their professionalism made a significant difference in the final result.",
    name: "— Olivia K., Entrepreneur",
  },
  {
    id: 5,
    content:
      "Our experience was defined by clarity, preparation, and steady communication from start to finish. Their understanding of timing and negotiation strategy proved invaluable. We felt supported, informed, and confident at every stage.",
    name: "— James L., Private Client",
  },
];

export const aboutcards: aboutcard[] = [
  {
    id: 1,
    title: "our vision",
    text: "Our vision is to redefine the standard of luxury property representation on a global scale. Through integrity and innovation, we aim to elevate both the experience and the expectation of modern real estate.",
  },
  {
    id: 2,
    title: "our mision",
    text: "Our mission is to represent exceptional homes with precision, discretion, and an unwavering commitment to excellence. Each engagement reflects our belief that luxury real estate is not simply a sale — it is a responsibility.",
  },
];

export const benefits: benefit[] = [
  {
    id: 1,
    icon: <FaHome />,
    title: "Private Buyer Representation",
    description:
      "We provide discreet acquisition services for clients seeking distinguished residences in prime locations. Every detail is handled with precision and confidentiality.",
  },
  {
    id: 2,
    icon: <FaGem />,
    title: "Strategic Property Marketing",
    description:
      "Our marketing approach combines global reach with curated storytelling, ensuring each residence is presented with the refinement and visibility it deserves.",
  },
  {
    id: 3,
    icon: <FaChartSimple />,
    title: "Investment Advisory",
    description:
      "Beyond lifestyle, we guide clients on long-term value, market positioning, and strategic property acquisition decisions designed to preserve and grow wealth.",
  },
  {
    id: 4,
    icon: <FaGlobeAmericas />,
    title: "Global Network Access",
    description:
      "Through an established international network, we connect buyers and sellers across key markets with discretion and efficiency.",
  },
];

export const FAQs: faq[] = [
  {
    value: "item-1",
    question: "How do I get started with buying or selling a property?",
    answer:
      "Simply reach out to our team for a consultation. We'll discuss your goals, timeline, and preferences, then create a clear strategy tailored to your needs.",
  },
  {
    value: "item-2",
    question: "Are consultations free?",
    answer:
      "Yes. Our initial consultation is completely complimentary and comes with no obligation. We believe in providing clarity and value before any commitment.",
  },
  {
    value: "item-3",
    question: "How do you determine the right price for a home?",
    answer:
      "We conduct a detailed market analysis based on recent comparable sales, property condition, location trends, and current demand to ensure strategic and competitive pricing.",
  },
  {
    value: "item-4",
    question: "What makes Aurelia Real Estate different?",
    answer:
      "We combine local market expertise with personalized service. Every client receives a tailored strategy, transparent communication, and dedicated support from start to finish.",
  },
  {
    value: "item-5",
    question: "How long does the buying or selling process take?",
    answer:
      "Timelines vary depending on market conditions and individual circumstances. After our initial consultation, we provide a clear roadmap and realistic timeframe specific to your situation.",
  },
];

export const socials: Social[] = [
  {
    id: 1,
    logo: <FaLinkedinIn />,
    href: "#",
  },
  {
    id: 2,
    logo: <FaSquareXTwitter />,
    href: "#",
  },
  {
    id: 3,
    logo: <FaInstagramSquare />,
    href: "#",
  },
  {
    id: 4,
    logo: <FaFacebook />,
    href: "#",
  },
];

export const properties: listings[] = [
  {
    id: 1,
    image: "/featured1.webp",
    title: "Modern 4-Bedroom Family Home in Westbrook",
    description:
      "4 Bedrooms • 3 Bathrooms • 2,450 sq ft • Private Garden • 2-Car Garage",
    tag: "For Sale",
  },
  {
    id: 2,
    image: "/featured2.webp",
    title: "Luxury Downtown Penthouse with City Views",
    description:
      "3 Bedrooms • 2 Bathrooms • 1,980 sq ft • Floor-to-Ceiling Windows • Rooftop Access",
    tag: "For Sale",
  },
  {
    id: 3,
    image: "/featured3.webp",
    title: "Contemporary 2-Bedroom Apartment in River District",
    description:
      "2 Bedrooms • 2 Bathrooms • 1,150 sq ft • Balcony • Secure Parking • swimming pool",
    tag: "For Rent",
  },
  {
    id: 4,
    image: "/featured4.webp",
    title: "Elegant 5-Bedroom Estate in Oakwood Hills",
    description:
      "5 Bedrooms • 4 Bathrooms • 3,800 sq ft • Swimming Pool • Landscaped Grounds",
    tag: "Featured",
  },
  {
    id: 5,
    image: "/featured5.webp",
    title: "Stylish Townhouse Near Central Park",
    description:
      "3 Bedrooms • 2.5 Bathrooms • 1,720 sq ft • Open-Plan Living • Private Patio",
    tag: "New Listing",
  },
];
export const houselist: listings[] = [
  {
    id: 1,
    image: "/listing1.webp",
    title: "Contemporary 3-Bedroom Home in Silver Creek",
    description:
      "3 Bedrooms • 2 Bathrooms • 1,980 sq ft • Open-Plan Living • Private Garden",
    tag: "For Sale",
  },
  {
    id: 2,
    image: "/listing7.webp",
    title: "Elegant 2-Bedroom City Apartment",
    description:
      "2 Bedrooms • 2 Bathrooms • 1,240 sq ft • Balcony • Secure Parking",
    tag: "For Rent",
  },
  {
    id: 3,
    image: "/listing3.webp",
    title: "Spacious 4-Bedroom Suburban Residence",
    description:
      "4 Bedrooms • 3 Bathrooms • 2,750 sq ft • Family Lounge • Double Garage",
    tag: "For Sale",
  },
  {
    id: 4,
    image: "/listing4.webp",
    title: "Modern 1-Bedroom Studio in Downtown",
    description:
      "1 Bedroom • 1 Bathroom • 720 sq ft • Floor-to-Ceiling Windows • City Views",
    tag: "For Rent",
  },
  {
    id: 5,
    image: "/listing5.webp",
    title: "Refined 5-Bedroom Home in Greenfield Estates",
    description:
      "5 Bedrooms • 4 Bathrooms • 3,600 sq ft • Landscaped Yard • Home Office",
    tag: "For Sale",
  },
  {
    id: 6,
    image: "/listing6.webp",
    title: "Stylish 3-Bedroom Townhouse",
    description:
      "3 Bedrooms • 2.5 Bathrooms • 1,850 sq ft • Private Patio • Attached Garage",
    tag: "New Listing",
  },
  {
    id: 7,
    image: "/listing2.webp",
    title: "Luxury 2-Bedroom Waterfront Apartment",
    description:
      "2 Bedrooms • 2 Bathrooms • 1,450 sq ft • Balcony • Waterfront Views",
    tag: "For Sale",
  },
  {
    id: 8,
    image: "/listing8.webp",
    title: "Contemporary 4-Bedroom Family Villa",
    description:
      "4 Bedrooms • 3 Bathrooms • 2,900 sq ft • Swimming Pool • Gated Community",
    tag: "For Sale",
  },
];

export const realtorscard: realtorcard[] = [
  {
    id: 1,
    image: "/realtor1.webp",
    title: "Zuri Mensah",
  },
  {
    id: 2,
    image: "/realtor2.webp",
    title: "Amara Okafor",
  },
  {
    id: 3,
    image: "/realtor3.webp",
    title: "Thabo Ndlovu",
  },
  {
    id: 4,
    image: "/realtor4.webp",
    title: "Kwame Adeyemi",
  },
];

export const statcard: stat[] = [
  {
    id: 1,
    icon: <FaUsers />,
    end: 15,
    delay: 0,
    span: "k+",
    text: "satisfied clients",
  },
  {
    id: 2,
    icon: <FaHome />,
    end: 300,
    delay: 1,
    span: "+",
    text: "real-estate sales",
  },
  {
    id: 3,
    icon: <FaSmile />,
    end: 99,
    delay: 2,
    span: "%",
    text: "client satisfaction",
  },
  {
    id: 4,
    icon: <FaAward />,
    end: 10,
    delay: 3,
    span: "+",
    text: "years experience",
  },
];

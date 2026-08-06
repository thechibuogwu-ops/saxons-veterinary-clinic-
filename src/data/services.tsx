import {
  Stethoscope,
  ShoppingBag,
  Ambulance,
  Microscope,
  MessagesSquare,
  HeartHandshake,
  SprayCan,
  type LucideIcon,
} from "lucide-react";
import { IMAGES } from "./site";

export interface Service {
  id: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  cta: string;
  bullets: string[];
}

export const SERVICES: Service[] = [
  {
    id: "examination",
    title: "Examination & Treatment of Pets",
    short:
      "Thorough health checks, accurate diagnosis and gentle treatment for dogs, cats, birds and more.",
    description:
      "From routine wellness checks to treating illness and injury, our clinic provides complete medical care for your pet. Dr. Ihedi carefully examines every patient, explains the diagnosis in plain language, and creates a treatment plan tailored to your pet's needs — including vaccinations, deworming, wound care and ongoing medication.",
    icon: Stethoscope,
    image: IMAGES.examination,
    cta: "Book an Examination",
    bullets: [
      "Full physical health examinations",
      "Vaccinations & deworming programs",
      "Treatment of illness, wounds & infections",
      "Follow-up care & health monitoring",
    ],
  },
  {
    id: "accessories",
    title: "Sales of Pet Accessories",
    short:
      "Quality pet food, collars, leashes, grooming supplies and everything your pet needs to thrive.",
    description:
      "Our in-house pet store stocks carefully selected food, treats, collars, leashes, feeding bowls, grooming tools, cages and toys. Every product is vet-approved, so you can shop with confidence knowing it is safe and beneficial for your companion.",
    icon: ShoppingBag,
    image: IMAGES.accessories,
    cta: "Visit Our Pet Store",
    bullets: [
      "Premium pet food & treats",
      "Collars, leashes & harnesses",
      "Grooming & hygiene products",
      "Cages, beds, bowls & toys",
    ],
  },
  {
    id: "ambulatory",
    title: "Ambulatory Veterinary Services",
    short:
      "We come to you — professional home visits and mobile veterinary care across Lagos.",
    description:
      "Can't make it to the clinic? Our ambulatory service brings professional veterinary care directly to your doorstep anywhere in Lagos. Ideal for nervous pets, large animals, multi-pet households, or emergencies when transportation is difficult.",
    icon: Ambulance,
    image: IMAGES.ambulatory,
    cta: "Request a Home Visit",
    bullets: [
      "Home consultations & treatment",
      "On-site vaccinations",
      "Emergency response visits",
      "Farm & kennel visits",
    ],
  },
  {
    id: "laboratory",
    title: "Basic Laboratory Tests",
    short:
      "Fast, reliable diagnostic testing to detect health issues early and treat them accurately.",
    description:
      "Accurate diagnosis starts with good data. Our laboratory performs essential diagnostic tests — blood work, parasite screening, skin scrapings and more — giving us a clear picture of your pet's health so treatment is precise, not guesswork.",
    icon: Microscope,
    image: IMAGES.laboratory,
    cta: "Book a Lab Test",
    bullets: [
      "Blood tests & screening",
      "Parasite & worm detection",
      "Skin & ear examinations",
      "Pre-treatment diagnostics",
    ],
  },
  {
    id: "consultancy",
    title: "Veterinary Consultancy",
    short:
      "Expert advice on pet nutrition, breeding, housing, farm setup and animal health management.",
    description:
      "Whether you're a first-time pet owner, a breeder, or setting up a livestock operation, we provide professional guidance on nutrition, housing, breeding, disease prevention and general animal husbandry — helping you make confident, informed decisions.",
    icon: MessagesSquare,
    image: IMAGES.consultancy,
    cta: "Get Expert Advice",
    bullets: [
      "Nutrition & feeding plans",
      "Breeding & reproduction advice",
      "Kennel & farm setup guidance",
      "Pet health education",
    ],
  },
  {
    id: "adoption",
    title: "Pet Adoption",
    short:
      "Find your perfect companion — healthy, vaccinated pets looking for loving homes.",
    description:
      "Looking to welcome a new family member? We connect loving homes with healthy dogs, cats and other pets. Every animal is examined, vaccinated and dewormed before adoption, and we guide you through settling your new companion in.",
    icon: HeartHandshake,
    image: IMAGES.adoption,
    cta: "Adopt a Pet",
    bullets: [
      "Health-checked & vaccinated pets",
      "Adoption guidance & support",
      "Post-adoption check-ups",
      "Responsible rehoming service",
    ],
  },
  {
    id: "fumigation",
    title: "Fumigation Services",
    short:
      "Professional fumigation and pest control for homes, kennels, offices and farms.",
    description:
      "Protect your family and pets from ticks, fleas, rodents and other pests. Our professional fumigation team uses safe, effective products to treat homes, kennels, poultry houses and business premises — with pet-safe protocols throughout.",
    icon: SprayCan,
    image: IMAGES.fumigation,
    cta: "Schedule Fumigation",
    bullets: [
      "Homes, offices & business premises",
      "Kennels & poultry houses",
      "Tick, flea & rodent control",
      "Pet-safe products & protocols",
    ],
  },
];

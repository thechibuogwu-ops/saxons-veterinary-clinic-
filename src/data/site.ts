export const SITE = {
  name: "Saxons Veterinary Clinic & Pet Stores",
  shortName: "Saxons Vet Clinic",
  vet: "Dr. Solomon C. Ihedi",
  address:
    "37, Powerline Opposite CAC Lion of Judah, Okunola Road, Egbeda, Lagos, Nigeria",
  phoneDisplay: "+234 816 503 3275",
  phoneRaw: "+2348165033275",
  whatsapp: "https://wa.me/2348165033275?text=Hello%20Saxons%20Veterinary%20Clinic%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20my%20pet.",
  email: "saxonsveterinaryclinic@gmail.com",
  instagram: "https://www.instagram.com/saxonsveterinary",
  instagramHandle: "@saxonsveterinary",
  facebook: "https://www.facebook.com/search/top?q=Saxon%20Veterinary%20Clinic%20and%20Pet%20Stores",
  facebookName: "Saxon Veterinary Clinic and Pet Stores",
  mapEmbed:
    "https://www.google.com/maps?q=Okunola%20Road%2C%20Egbeda%2C%20Lagos%2C%20Nigeria&z=15&output=embed",
};

export const IMAGES = {
  hero: "https://images.pexels.com/photos/6235648/pexels-photo-6235648.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  examination:
    "https://images.pexels.com/photos/7470634/pexels-photo-7470634.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ambulatory:
    "https://images.pexels.com/photos/7469274/pexels-photo-7469274.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  laboratory:
    "https://images.pexels.com/photos/4031416/pexels-photo-4031416.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  labNotes:
    "https://images.pexels.com/photos/8770725/pexels-photo-8770725.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  consultancy:
    "https://images.pexels.com/photos/5163807/pexels-photo-5163807.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  adoption:
    "https://images.pexels.com/photos/30577789/pexels-photo-30577789.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  accessories:
    "https://images.pexels.com/photos/37559533/pexels-photo-37559533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  fumigation:
    "https://images.pexels.com/photos/4176541/pexels-photo-4176541.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  catCheckup:
    "https://images.pexels.com/photos/33394308/pexels-photo-33394308.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  kittenCare:
    "https://images.pexels.com/photos/33998172/pexels-photo-33998172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  dogVetCheck:
    "https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  parrot:
    "https://images.pexels.com/photos/17502287/pexels-photo-17502287.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  happyOwner:
    "https://images.pexels.com/photos/20483265/pexels-photo-20483265.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  doctor: "/images/dr-solomon.jpg",
};

export type PageKey = "home" | "about" | "services" | "book" | "contact";

export const NAV_LINKS: { key: PageKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "about", label: "About Us" },
  { key: "services", label: "Services" },
  { key: "book", label: "Book Appointment" },
  { key: "contact", label: "Contact" },
];

import React, { useState, useEffect, useRef } from 'react';

// --- DATA DEFINITIONS ---

interface Listing {
  id: string;
  name: string;
  category: string;
  location: string;
  price: string;
  size: string;
  image: string;
  desc: string;
  tag: string;
}

const PLOTS_DATA: Listing[] = [
  {
    id: 'plot-1',
    name: 'The Residental plots',
    category: 'residential',
    location: '  ',
    price: '₹1.6 Cr',
    size: '3,200 sq.ft.',
    image: 'https://www.omshakthy.com/images/mob-banner1.jpg',
    desc: 'DTCP approved luxury gated community land plot with beachfront panorama views. Features 30ft internal concrete roads, dual-side underground water pipelines, fully landscaped avenue plantations, and 24/7 solar-powered street lighting.',
    tag: 'oceanView',
  },
  {
    id: 'plot-2',
    name: 'Riverfront Green Block',
    category: 'exclusive',
    location: '',
    price: '₹95 L',
    size: '2,400 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOseRcdvg0s-EQZtrLSNVgfQIzcY9Rq3qmP2mSZkkbotruPNru_ZBtGmE&s=10',
    desc: 'CMDA sanctioned premium layout directly overlooking the tranquil backwaters. Complete with dedicated open parks, rain-water harvesting infrastructure, pre-laid block borders, and high compound wall protection.',
    tag: 'waterside',
  },
  {
    id: 'plot-3',
    name: 'The Crest Highlands',
    category: 'residential',
    location: '',
    price: '₹1.20 Cr',
    size: '2,800 sq.ft.',
    image: 'https://www.twofoldproperty.com/project_folder/gallery/107002239Plots-Near-Poonamallee-S&P-The-Crest-6.jpg',
    desc: 'Breathtaking elevation facing natural hill reserves. Ideal for isolated luxury estates. Includes high-capacity water wells, 100% clear patta transfer registries, and immediate permission for multi-story residential designs.',
    tag: 'mountainview',
  },
  {
    id: 'plot-4',
    name: ' Estate Yard',
    category: 'commercial',
    location: '',
    price: '₹5.40 Cr',
    size: '4,800 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWsFyY-dj2G8UaQ_M6gVQQV46VlhUUPhx5CUnTl3usd0Nd-hA_fgu9EwE&s=10',
    desc: 'Unmatched corner property commercial plot. Highly coveted business hub zone with maximum FSI allowance. Perfect for high-density corporate offices or prime multi-tenant retail malls.',
    tag: 'cornerPlot',
  },
  {
    id: 'plot-5',
    name: 'The city residence',
    category: 'residential',
    location: '',
    price: '₹68 L',
    size: '1,800 sq.ft.',
    image: 'https://www.chennaiproperties.com/projectsgallery/5965/salepageimages/SRK_Nagar_1.jpg',
    desc: 'Surrounded by city centered. Safe gated security, perfect for families. Includes three-phase EB connection capability, rapid metropolitan road transit access, and potable ground drinking water.',
    tag: 'natureReserve',
  },
  {
    id: 'plot-6',
    name: ' Commercial estate',
    category: 'commercial',
    location: '',
    price: '₹8.90 Cr',
    size: '7,500 sq.ft.',
    image: 'https://housing-images.n7net.in/4f2250e8/de22bf150d6cd7a1a2462c5624ff657d/v0/large/jayam_opal_springs-tambaram-chennai-jayam_foundation.jpeg',
    desc: 'FSI certified double-frontage land package ready for immediate multistory IT building development. Highly accessible location with standard wide service lane entries and solid rock subterranean foundation.',
    tag: 'cbd',
  },
  {
    id: 'plot-7',
    name: 'Golden Acres ',
    category: 'residential',
    location: '',
    price: '₹55 L',
    size: '1,500 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn7BCXtYQr-4g5RRRBPu8hpX8hyPmrdpvgew2qO0PUkbOnhVP5YR9IbuU&s=10',
    desc: 'DTCP layout in a rapidly growing residential corridor. Well connected to GST Road and Chengalpattu junction. Includes compound wall, streetlights, and rainwater harvesting.',
    tag: 'budget',
  },
  {
    id: 'plot-8',
    name: 'Marina Meadows Block',
    category: 'exclusive',
    location: '',
    price: '₹3.20 Cr',
    size: '3,600 sq.ft.',
    image: 'https://findbhk.com/_next/image?url=https%3A%2F%2Ffirebasestorage.googleapis.com%2Fv0%2Fb%2Ffindbhk-29272.appspot.com%2Fo%2FprojectGallery%252F1xyGVcgUzebKB0VPebs00.webp%3Falt%3Dmedia%26token%3D8d490a4a-b341-4d72-83d8-4837d30fb2ce&w=1536&q=75',
    desc: 'Ultra-premium coastal layout 500m from the shoreline. Fully gated with 24/7 security, BESCOM underground cabling, and architect-curated landscaped entry boulevard.',
    tag: 'coastal',
  },
  {
    id: 'plot-9',
    name: ' Smart Hub plots',
    category: 'commercial',
    location: '',
    price: '₹4.10 Cr',
    size: '5,200 sq.ft.',
    image: 'https://housing-images.n7net.in/01c16c28/0246b88a0d67496cad9d22e4a878d2c5/v0/medium/residential_plot-for-sale-maamallapuram-Chennai-plot_view.jpg',
    desc: 'High-visibility commercial land adjacent to the MRTS Velachery station. Ideal for mixed-use development with premium frontage and full approvals from CMDA.',
    tag: 'metro',
  }
];

const PROPERTIES_DATA: Listing[] = [
  {
    id: 'prop-1',
    name: 'Apartment Properties',
    category: 'villa',
    location: ' ',
    price: '₹1.5 Cr',
    size: '5,500 sq.ft.',
    image: 'https://cdn.confident-group.com/wp-content/uploads/2024/12/27103036/types-of-real-estate-overview-scaled.jpg',
    desc: 'An architectural feat in warm cast concrete and seamless double-glazed glass panes. Custom interior features premium Italian Carrara marble, a private 15-meter temperature-controlled lap pool, home cinema, and high-tech VRV air climate systems.',
    tag: 'awardwinning',
  },
  {
    id: 'prop-2',
    name: 'The Ivory Residence',
    category: 'penthouse',
    location: '',
    price: '₹4.80 Cr',
    size: '4,200 sq.ft.',
    image: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1228140520279044453/original/fdcc1385-ef05-4b15-a26d-5d7695633940.jpeg?im_w=720',
    desc: 'A minimal duplex penthouse with standard sandblasted marble surfaces and a personal rooftop loop. Incorporates bespoke sound insulation, fully customized German built-in kitchens, and spectacular private sky deck views.',
    tag: 'minimalist',
  },
  {
    id: 'prop-3',
    name: 'Flat properties',
    category: 'villa',
    location: '',
    price: '₹1 Cr',
    size: '4,900 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYeHVohpg5czU82-pwyx-ev1rEroOEj7w2ChVGjjkIXIdnunGFL9XezfEY&s=10',
    desc: 'Traditional South Indian pillar work fused with Scandinavian wood textures. Boasts a massive organic courtyard, custom teak wood rafters, solar power net-metering grid, and premium smart home automated automation.',
    tag: 'luxurystyle',
  },
  {
    id: 'prop-4',
    name: 'Heritage Court',
    category: 'heritage',
    location: '',
    price: '₹50 L',
    size: '3,100 sq.ft.',
    image: 'https://i2.au.reastatic.net/569x368-crop,progressive/94f244c0d4020267d9265db620a0f36a587b398977f7cd39fcdd14176e9cf25f/main.jpg',
    desc: 'Carefully restored 1920 courtyard villa with deep red oxide flooring and open courtyard trees. Retains pristine vintage brass fixtures, beautifully carved heritage beams, and an authentic separate guest suite.',
    tag: 'authentic',
  },
  {
    id: 'prop-5',
    name: 'Sleek Sky Bungalow',
    category: 'penthouse',
    location: '',
    price: '₹1.20 Cr',
    size: '6,100 sq.ft.',
    image: 'https://www.chaithanya.com/wp-content/themes/hello-elementor/landingpage/assets/images/home/property-card-img2.webp',
    desc: 'Triple height living room with 360 views of Chennai city skyline. Personalized high-speed lift access, private glass wine cellar, smart sensory ambient lighting, and pre-fitted high-end acoustics system.',
    tag: 'preeminent',
  },
  {
    id: 'prop-6',
    name: 'The Obsidian Pavilion',
    category: 'villa',
    location: '',
    price: '₹1 Cr',
    size: '7,200 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSivst0cbdmIRZC2AD6YZoetj_G_nmXIYJE-pcTDxz_t7_cRmEHsEnQwo_I&s=10',
    desc: 'Stained anthracite steel skeleton framing absolute luxury interior pools and sunrooms. Features top-tier customized biometric locks, a massive 6-car subterranean driveway, and sweeping beachfront garden paths.',
    tag: 'statement',
  },
  {
    id: 'prop-7',
    name: 'Coral Crest Residence',
    category: 'villa',
    location: '',
    price: '₹2.30 Cr',
    size: '4,100 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQITbyPOX7C_JCBtkXkEC7op3WYzjquTRRjby_cwR-Su1bwv0eQb6dO8V0&s=10',
    desc: 'Immaculate riverside estate with elevated terrace gardens and wraparound verandahs. Fitted with Japanese soaking bath, Italian modular kitchen, double-height foyer, and a dedicated private study wing.',
    tag: 'riverside',
  },
  {
    id: 'prop-8',
    name: ' Tower Penthouse',
    category: 'penthouse',
    location: '',
    price: '₹1.60 Cr',
    size: '3,800 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQStlBX0gj1_9ZDPpyn487NylT26gkBSKiPrh-gFPKibJHeCFfsnyyEv7kk&s=10',
    desc: 'Contemporary sky-level penthouse with panoramic corridor views. Includes private infinity plunge pool, Bose smart audio throughout, premium German modular wardrobes, and direct underground parking access.',
    tag: 'skyline',
  },
  {
    id: 'prop-9',
    name: 'The Verdant Estate',
    category: 'heritage',
    location: '',
    price: '₹1.10 Cr',
    size: '3,500 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP6fKDqwplGsewx-ql16ejIJ73eQkVy8hUbJMWR9Kmk14_pcyDL9SQDUM&s=10',
    desc: 'A late colonial residence fully restored with modern comforts. Original Athangudi tile floors, hand-carved teak staircases, high ceilings, and a lush private garden backing onto the Adyar river embankment.',
    tag: 'colonial',
  }
];

const RENT_DATA: Listing[] = [
  {
    id: 'rent-1',
    name: 'Rental Houses',
    category: 'loft',
    location: '',
    price: '₹ 3L /year',
    size: '2,100 sq.ft.',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
    desc: 'Double-tier architectural loft featuring raw brick aesthetics and integrated designer elements. Equipped with modern built-in premium appliances, walk-in closets, and private dual terrace balconies.',
    tag: 'modern',
  },
  {
    id: 'rent-2',
    name: 'The Sea Breeze Studio',
    category: 'apartment',
    location: '',
    price: '₹65,000 /mo',
    size: '1,250 sq.ft.',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=800',
    desc: 'Unobstructed visual access to the ocean. Fully curated by high-quality interior designers. Features specialized thermal insulation glass, pre-installed smart water purifiers, and automated curtains.',
    tag: 'beachfront',
  },
  {
    id: 'rent-3',
    name: '2BHK Flats',
    category: 'apartment',
    location: '',
    price: '₹1.60 L /mo',
    size: '2,900 sq.ft.',
    image: 'https://sagerealty.in/assets/image/popular_link_img/2%20BHK%20Flats%20in%20Bhopal-.jpg',
    desc: 'Highly secluded address enveloped by ancient rain trees. Premium automated light panels, pre-installed security biometric hubs, wrap-around high-security perimeter, and multi-zone climate control.',
    tag: 'highsecurity',
  },
  {
    id: 'rent-4',
    name: '3BHK Flats',
    category: 'studio',
    location: 'Adyar Gateway, Chennai',
    price: '₹42,000 /mo',
    size: '900 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqnOnhmDwTi4ClW3KEEso3Vz7HrdHIEyXC1KbhnVd5yyIIS-jni_FvM2U&s=10',
    desc: 'Smart-home space layout optimal for professionals. Walking distance to elite cafes and fitness lanes. Beautifully configured with modular storage walls and state-of-the-art sensory kitchen.',
    tag: 'microhome',
  },
  {
    id: 'rent-5',
    name: 'The Single Villa',
    category: 'villa',
    location: 'Palavakkam Garden, Chennai',
    price: '₹2.50 L /mo',
    size: '4,000 sq.ft.',
    image: 'https://4.imimg.com/data4/PP/MX/FUSIONI-31203782/prod-image-500x500.jpg',
    desc: 'Exclusive rental lawn home with large automated water pool and full power-generator backup. Highly landscaped zen rear gardens, dedicated staff guest rooms, and top-of-the-line kitchen installations.',
    tag: 'luxestate',
  },
  {
    id: 'rent-6',
    name: '2BHK House',
    category: 'loft',
    location: '',
    price: '₹1.95 L /mo',
    size: '3,300 sq.ft.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqP2Tk_nokUdjneVbz0KpYPNwZbhU0cvAc4ky-8GxVepU3h-wHwXz_2PkS&s=10',
    desc: 'Luxurious wooden panels, floor-to-ceiling panoramic sliding partitions, and premium kitchen. Includes advanced digital intercom frameworks, three secure premium parking bays, and personalized direct service entryway.',
    tag: 'premier',
  },
  {
    id: 'rent-7',
    name: '3 BHK House',
    category: 'villa',
    location: '',
    price: '₹3.10 L /mo',
    size: '4,800 sq.ft.',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDhFqfXGKAwjnPfIFUTee0e6LauJ9q3StqCfA8QA1usaDmBeTmN1WbDmnLt8jwf3V03nnpxdiifS5TFcgfF1DflpcMDyztDtHEwCrjW1cd1FlPSn4FGy10nzsXvpLONSM2bGXKdrw3rAY/s1920/cute-modern-home.jpg',
    desc: 'Elegant independent row villa with private garden, covered car park, and premium club facilities. Ideal for expats and senior executives. Minutes from Elliot Beach with 24/7 concierge support.',
    tag: 'executive',
  },
  {
    id: 'rent-8',
    name: 'premium house sell',
    category: 'studio',
    location: '',
    price: '₹38,000 /mo',
    size: '750 sq.ft.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
    desc: 'Ultra-modern micro-studio next to Sholinganallur IT Park. Perfect for tech professionals. High-speed fibre, smart locks, premium kitchen, zero brokerage, and flexible lease terms.',
    tag: 'techzone',
  },
  {
    id: 'rent-9',
    name: 'PG rentals',
    category: 'apartment',
    location: '',
    price: '₹10 K /mo',
    size: '2,200 sq.ft.',
    image: 'https://gsh-cdn.sgp1.cdn.digitaloceanspaces.com/assets/img/no-broker-chennai/PRT772/room-on-rent-in-chennai/pg-in-ponneri_1697628067.jpg',
    desc: "Upscale PG for Students/Workers . Includes premium gymnasium access, rooftop pool, concierge service, and interiors finished with an premium style .",
    tag: 'cultural',
  }
];

const FAQ_DATA = [
  {
    id: 'faq-1',
    q: 'How does Roofline Properties ensure clear legal ownership?',
    a: 'Every single asset listed (whether commercial, residential plot, or premium estate) goes through a rigorous legal scrutiny by our expert legal advisors. We verify DTCP, CMDA, patta transfers, parent deeds, and encumbrance certificates for at least 30 years before listed. Our clients receive a bound physical file containing absolute digital and raw verified copies.',
  },
  {
    id: 'faq-2',
    q: 'Can I purchase residential plots with my bugdet?',
    a: 'Yes, you can purchase real estate plots or built properties . Our specialized concierge desk streamlines registration, banking compliance, and power-of-attorney services without demanding physical cross-border travel and provide within your budget.',
  },
  {
    id: 'faq-3',
    q: 'What is the secret behind the Card Assembly structure?',
    a: 'We believe real estate is architectural art. The dynamic card assembly visualizes how different design elements, raw land layouts, and luxurious masonry come together seamlessly from chaotic raw concepts (scattered state) to pristine structures (assembled state) at Roofline Properties.',
  },
  {
    id: 'faq-4',
    q: 'Do you offer direct assistance with high-value banking and home loans?',
    a: 'We have direct institutional relationships with major banks including SBI, HDFC, ICICI, and Axis Bank. Our finance advisors manage the complete documentation assembly, valuation appraisals, and quick disbursement pipelines on your behalf.',
  },
  {
    id: 'faq-5',
    q: 'What are the usual maintenance fees for rental villas and penthouses?',
    a: 'Maintenance fees are completely transparently laid out inside our initial customized draft leases. They usually encompass shared facility electricity, pool sanitizing, organic gardens upkeep, high-security guards, and localized high-speed generator fuels.',
  },
  {
    id: 'faq-6',
    q: 'What are the difference parameters between CMDA vs DTCP approved layouts in Chennai?',
    a: 'CMDA (Chennai Metropolitan Development Authority) regulates development projects within the core Chennai Metropolitan Area, ensuring compliance with metropolitan urban designs. DTCP (Directorate of Town and Country Planning) approves developments in surrounding layout clusters across Tamil Nadu outside metropolitan blocks. Both are fully audited by Roofline to verify precise water-drain and wide transit road plans.',
  },
  {
    id: 'faq-7',
    q: 'Can I appoint an independent structural engineer to inspect built properties?',
    a: 'We absolutely encourage independent third-party structural inspections. We maintain active architectural blueprints, soil test parameters, reinforced concrete testing cylinders reports, and quality catalogs of every material used, ensuring complete glass-box transparency.',
  },
  {
    id: 'faq-8',
    q: 'What are the average stamp duty and registration costs involved in Chennai?',
    a: 'Under current Tamil Nadu guidelines, stamp duty stands at approximately 7% of the guideline rate or consensus value, with an additional 4% registration fee. Our registration concierge team guides you through the precise computations and handles all slot bookings at the Sub-Registrar Offices.',
  }
];

const OUR_PROJECTS = [
  {
    id: 'proj-1',
    name: 'Luxury Township',
    status: 'Completed',
    year: '',
    location: '',
    units: '48 Villas',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    desc: 'A landmark gated community of 48 luxury villas, featuring private pools, landscaped promenades, and smart home automation throughout the entire furnished structure.',
  },
  {
    id: 'proj-2',
    name: 'Apartments',
    status: 'Completed',
    year: '',
    location: '',
    units: '12 Penthouses',
    image: 'https://q-xx.bstatic.com/xdata/images/hotel/608x352/813944518.webp?k=a5e88c17280be0d0a5941fe67af2caa4fc0c05aae9d7ee814898269f1710f95b&o=',
    desc: 'An exclusive level of developing the high infrastructured apartments, each with private sky gardens, infinity-edge houses and panoramic city views.',
  },
  {
    id: 'proj-3',
    name: 'Plotted Enclave',
    status: 'Ongoing',
    year: '',
    location: '',
    units: '120 Plots',
    image: 'https://justabode.com/public/frontend/uploads/17135890971.webp',
    desc: 'DTCP-approved plotted development across 12 acres along the  tech corridor. Designed for investors and end-users seeking fully legal residential plots.',
  },
  {
    id: 'proj-4',
    name: ' Residence House',
    status: 'Upcoming',
    year: '',
    location: '',
    units: '6 Heritage Homes',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXncvi3no-KqtrAAbegBOr0rgQR4CjloqC-FblL9X7g4UNXEKBU2F7pW4&s=10',
    desc: 'An intimate collection of  heritage houses reimagined for modern luxury living, preserving original natural home living architectural character.',
  },
];

const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Legal Clarity First',
    desc: 'Every property undergoes a 30-year deed audit, DTCP/CMDA verification, and encumbrance clearance before listing. Zero hidden legal risks.',
  },
  {
    number: '02',
    title: 'Chennai Market Specialists',
    desc: 'Over a decade of hyper-local expertise across ECR, OMR, Adyar, Mylapore, and Boat Club corridors — we know every micro-market intimately.',
  },
  {
    number: '03',
    title: 'Concierge-Grade Service',
    desc: 'From site visits to registration, bank documentation to handover — our dedicated concierge manages every stage so you can simply invest.',
  },
  {
    number: '04',
    title: 'Transparent Pricing',
    desc: 'No hidden commissions. All-inclusive pricing with stamp duty calculations, registration fees, and brokerage disclosed upfront.',
  },
  {
    number: '05',
    title: 'NRI-Friendly Process',
    desc: 'Dedicated NRI desk with power-of-attorney services, remote site tours, and digital documentation — buy your dream Chennai property from anywhere.',
  },
  {
    number: '06',
    title: 'Bank-Backed Trust',
    desc: 'Direct tie-ups with SBI, HDFC, ICICI, and Axis Bank. Fast-track home loan processing with pre-approved project status for most listings.',
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionDir, setTransitionDir] = useState<'in' | 'out'>('out');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Filter states removed — filters no longer displayed on listing pages

  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [trail1, setTrail1] = useState({ x: -100, y: -100 });
  const [trail2, setTrail2] = useState({ x: -100, y: -100 });
  const [isPointerHovered, setIsPointerHovered] = useState<boolean>(false);

  const [scrollOffsetY, setScrollOffsetY] = useState<number>(0);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Properties',
    message: '',
  });
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const [cardsAssembled, setCardsAssembled] = useState<boolean>(false);

  // Card image overrides: key = listing id, value = object URL from file upload
  const [cardImages, setCardImages] = useState<Record<string, string>>({});

  const handleCardImageUpload = (id: string, file: File) => {
    const url = URL.createObjectURL(file);
    setCardImages((prev) => ({ ...prev, [id]: url }));
  };

  const handleCardImageReset = (id: string) => {
    setCardImages((prev) => {
      const next = { ...prev };
      if (next[id]) URL.revokeObjectURL(next[id]);
      delete next[id];
      return next;
    });
  };

  const [windowDimensions, setWindowDimensions] = useState({ w: 1200, h: 800 });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setWindowDimensions({ w: window.innerWidth, h: window.innerHeight });
      const handleResize = () => {
        setWindowDimensions({ w: window.innerWidth, h: window.innerHeight });
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let cancelId: number;
    const updateTrail = () => {
      setTrail1((prev) => ({
        x: prev.x + (mousePos.x - prev.x) * 0.18,
        y: prev.y + (mousePos.y - prev.y) * 0.18,
      }));
      setTrail2((prev) => ({
        x: prev.x + (mousePos.x - prev.x) * 0.09,
        y: prev.y + (mousePos.y - prev.y) * 0.09,
      }));
      cancelId = requestAnimationFrame(updateTrail);
    };
    cancelId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(cancelId);
  }, [mousePos]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollOffsetY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') {
      setCardsAssembled(false);
      const timer = setTimeout(() => {
        setCardsAssembled(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const navigateTo = (pageName: string) => {
    setNavOpen(false);
    setIsTransitioning(true);
    setTransitionDir('in');

    setTimeout(() => {
      setCurrentPage(pageName);
      setTransitionDir('out');
      window.scrollTo({ top: 0, behavior: 'instant' as any });
      
      setTimeout(() => {
        setIsTransitioning(false);
      }, 650);
    }, 650);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setContactForm({
      name: '',
      email: '',
      phone: '',
      interest: 'Properties',
      message: '',
    });
  };

  // CHANGE 1: Images pushed down — top values increased and bottom values decreased to float lower
  const floatingImages = [
    {
      id: 'f-1',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBcvomk170lt3O_uEpcuhVPLQ6MjTRCvZg6GqcIlU9eGVEwgLY_L1Z6s5I&s=10',
      tag: 'Properties',
      title: 'Obsidian Villa',
      dest: 'properties',
      top: '34%',      // was 12% — pushed down
      left: '8%',
      width: '260px',
      height: '340px',
      depth: 0.035,
    },
    {
      id: 'f-2',
      src: 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTI1MTk0NTkyMjY2MTMzNzgyNg==/original/70e082d9-4b1e-4dab-9206-14660a125387.jpeg?im_w=720',
      tag: 'Plots',
      title: 'Oceanic Fields',
      dest: 'plots',
      top: '36%',      // was 15% — pushed down
      right: '6%',
      width: '240px',
      height: '310px',
      depth: -0.04,
    },
    {
      id: 'f-3',
      src: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=600',
      tag: 'Rent',
      title: 'Nordic Loft',
      dest: 'rent',
      bottom: '4%',    // was 18% — lower in the frame
      left: '5%',
      width: '230px',
      height: '300px',
      depth: -0.025,
    },
    {
      id: 'f-4',
      src: 'https://protechgroup.in/wp/wp-content/uploads/2021/09/Sky-villa-duplex-in-the-sky.webp',
      tag: 'Properties',
      title: 'Sky Duplex',
      dest: 'properties',
      bottom: '2%',    // was 15% — lower in the frame
      right: '8%',
      width: '270px',
      height: '360px',
      depth: 0.045,
    },
    {
      id: 'f-5',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6CeDxrS8iGjx2xq-cAtevBFTK3VGfesm1PW0_4LMjFLUeBiz36M0AeZg&s=10',
      tag: 'Plots',
      title: 'The luxury plots',
      dest: 'plots',
      top: '68%',      // was 55% — pushed down
      left: '28%',
      width: '180px',
      height: '240px',
      depth: 0.015,
    },
    {
      id: 'f-6',
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAFfPXSTpaWY7nlTRftQn3uAYt51glGPDqru2mdfprSBW1VDqHvT87atE&s=10',
      tag: 'Rent',
      title: 'Shingle Garden Villa',
      dest: 'rent',
      top: '65%',      // was 52% — pushed down
      right: '25%',
      width: '190px',
      height: '250px',
      depth: -0.02,
    },
  ];

  const getCardScatterStyle = (index: number) => {
    if (cardsAssembled) {
      return {
        opacity: 1,
        transform: 'translate3d(0, 0, 0) scale(1) rotate(0deg)',
        transition: `transform 1000ms cubic-bezier(0.25, 1, 0.35, 1) ${index * 80}ms, opacity 800ms ease ${index * 80}ms`,
      };
    }

    const scatterOffsets = [
      { dx: -240, dy: 160, rot: -15, sc: 0.8 },
      { dx: 310, dy: -200, rot: 12, sc: 0.75 },
      { dx: -180, dy: -280, rot: -18, sc: 0.85 },
      { dx: 260, dy: 300, rot: 22, sc: 0.7 },
      { dx: -320, dy: -120, rot: -8, sc: 0.9 },
      { dx: 190, dy: 240, rot: 14, sc: 0.8 },
    ];

    const pick = scatterOffsets[index % scatterOffsets.length];
    return {
      opacity: 0,
      transform: `translate3d(${pick.dx}px, ${pick.dy}px, 0px) scale(${pick.sc}) rotate(${pick.rot}deg)`,
      transition: 'none',
    };
  };

  return (
    <div className="relative min-h-screen bg-white text-neutral-900 overflow-x-hidden selection:bg-[#E05454]/10 selection:text-neutral-900 font-sans pb-16">
      
      {/* DOT TRAIL CURSOR */}
      {/* Echo dot 2 — furthest, most faded */}
      <div
        className="fixed pointer-events-none z-[9996] rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${trail2.x}px`,
          top: `${trail2.y}px`,
          width: isPointerHovered ? '10px' : '7px',
          height: isPointerHovered ? '10px' : '7px',
          background: '#E05454',
          opacity: 0.2,
          transition: 'width 0.3s, height 0.3s',
        }}
      />
      {/* Echo dot 1 — middle */}
      <div
        className="fixed pointer-events-none z-[9997] rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${trail1.x}px`,
          top: `${trail1.y}px`,
          width: isPointerHovered ? '12px' : '9px',
          height: isPointerHovered ? '12px' : '9px',
          background: '#E05454',
          opacity: 0.45,
          transition: 'width 0.3s, height 0.3s',
        }}
      />
      {/* Main dot */}
      <div
        className="fixed pointer-events-none z-[9999] rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          width: isPointerHovered ? '14px' : '10px',
          height: isPointerHovered ? '14px' : '10px',
          background: '#E05454',
          opacity: 1,
          transition: 'width 0.25s, height 0.25s',
        }}
      />

      {/* CHANGE 3a: CURTAIN COLOR CHANGED FROM RED TO WHITE */}
      <div 
        className={`fixed inset-0 bg-white z-[900] pointer-events-none transition-transform duration-[650ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isTransitioning 
            ? (transitionDir === 'in' ? 'scale-y-100 origin-bottom' : 'scale-y-0 origin-top') 
            : 'scale-y-0 origin-top'
        }`}
        style={{ boxShadow: isTransitioning ? '0 0 0 1px #e5e5e5' : 'none' }}
      />

      {/* HEADER NAV — CHANGE 1: Logo made bigger */}
      <header className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 py-6 md:px-12 md:py-8 transition-colors duration-500 ${navOpen ? 'text-white' : 'text-neutral-900'}`}>
        <button 
          onClick={() => navigateTo('home')}
          onMouseEnter={() => setIsPointerHovered(true)}
          onMouseLeave={() => setIsPointerHovered(false)}
          className="text-left select-none outline-none focus:outline-none cursor-none"
        >
          {/* CHANGE 1: Logo size increased significantly */}
          <span className="font-serif italic font-light tracking-widest text-3xl md:text-4xl block leading-none">Roofline</span>
          <span className="text-[11px] tracking-[0.3em] uppercase block text-[#E05454] font-mono mt-1">Properties</span>
        </button>

        {/* Hamburger menu */}
        <button 
          onClick={() => setNavOpen(!navOpen)}
          onMouseEnter={() => setIsPointerHovered(true)}
          onMouseLeave={() => setIsPointerHovered(false)}
          className="relative w-10 h-10 flex flex-col justify-center items-end gap-1.5 focus:outline-none group z-[800] cursor-none"
          aria-label="Toggle Menu"
        >
          <span 
            className={`h-[1px] transition-all duration-500 ease-in-out ${
              navOpen ? 'w-8 rotate-45 translate-y-[7px] bg-white' : 'w-8 group-hover:w-6 bg-neutral-900'
            }`} 
          />
          <span 
            className={`h-[1px] transition-all duration-300 ease-in-out ${
              navOpen ? 'w-0 opacity-0 bg-white' : 'w-6 bg-neutral-900'
            }`} 
          />
          <span 
            className={`h-[1px] transition-all duration-500 ease-in-out ${
              navOpen ? 'w-8 -rotate-45 translate-y-[-7px] bg-white' : 'w-4 group-hover:w-8 bg-neutral-900'
            }`} 
          />
        </button>
      </header>

      {/* NAV OVERLAY — backdrop */}
      <div
        onClick={() => setNavOpen(false)}
        className={`fixed inset-0 bg-black/40 z-[690] transition-opacity duration-500 ${navOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* NAV PANEL — right quarter slide-in */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-1/4 bg-[#1D1916] z-[700] flex flex-col justify-center transition-transform duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          navOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setNavOpen(false)}
          onMouseEnter={() => setIsPointerHovered(true)}
          onMouseLeave={() => setIsPointerHovered(false)}
          className="absolute top-6 right-8 text-white/60 hover:text-white transition-colors cursor-none"
          aria-label="Close menu"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <line x1="4" y1="4" x2="24" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="24" y1="4" x2="4" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <nav className="px-8 md:px-10">
          <ul className="space-y-6">
            {[
              { id: 'home', title: 'Home' },
              { id: 'plots', title: 'Plots' },
              { id: 'properties', title: 'Properties' },
              { id: 'rent', title: 'Rent' },
              { id: 'faq', title: 'FAQ' },
              { id: 'contact', title: 'Contact' }
            ].map((link, idx) => (
              <li key={link.id} className="overflow-hidden">
                <button
                  onClick={() => navigateTo(link.id)}
                  onMouseEnter={() => setIsPointerHovered(true)}
                  onMouseLeave={() => setIsPointerHovered(false)}
                  className={`font-serif tracking-wide italic font-light text-xl md:text-2xl block text-[#FAF8F5] hover:text-[#E05454] transition-all duration-500 transform ease-out py-1.5 ${
                    navOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
                  }`}
                  style={{ transitionDelay: `${idx * 60 + 100}ms` }}
                >
                  {link.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ========= LANDING HOME PAGE ========= */}
      {currentPage === 'home' && (
        <div className="w-full bg-white text-neutral-900">
          
          {/* Hero section */}
          <section className="relative min-h-[100vh] w-full flex items-center justify-center pt-16 overflow-hidden px-4">
            
            {/* Floating drift images */}
            <div className="absolute inset-0 pointer-events-none select-none z-10">
              {floatingImages.map((img) => {
                const offsetX = (mousePos.x - windowDimensions.w / 2) * img.depth;
                const offsetY = (mousePos.y - windowDimensions.h / 2) * img.depth;
                const scrollParallaxY = scrollOffsetY * img.depth * 2;

                return (
                  <div
                    key={img.id}
                    onClick={() => navigateTo(img.dest)}
                    onMouseEnter={() => setIsPointerHovered(true)}
                    onMouseLeave={() => setIsPointerHovered(false)}
                    className="absolute pointer-events-auto bg-white border border-gray-100 rounded-sm p-2 shadow-xl group transition-all duration-700 ease-out cursor-none active:scale-[0.98]"
                    style={{
                      top: img.top,
                      left: img.left,
                      right: img.right,
                      bottom: img.bottom,
                      width: img.width,
                      height: img.height,
                      transform: `translate3d(${offsetX}px, ${offsetY + scrollParallaxY}px, 0) rotate(${offsetX * 0.05}deg)`,
                    }}
                  >
                    <div className="relative w-full h-full overflow-hidden rounded-xs bg-gray-50">
                      <img 
                        src={img.src} 
                        alt={img.title} 
                        className="w-full h-full object-cover transition-transform duration-[1200ms] cubic-bezier(0.25, 1, 0.3, 1) group-hover:scale-105"
                        loading="eager"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                        <span className="text-[10px] font-mono tracking-widest text-[#E05454] uppercase block mb-1">{img.tag}</span>
                        <h4 className="font-serif italic font-light text-lg text-white leading-none mb-2">{img.title}</h4>
                        <span className="text-[9px] tracking-widest font-mono text-white/70 uppercase border-t border-white/15 pt-1.5 block">TOUCH TO CHOOSE</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CHANGE 1: Center title — removed italic red "roofline properties", kept only big black ROOFLINE + red "properties" */}
            <div className="relative z-0 text-center select-none max-w-5xl pointer-events-none">
              
              <span className="text-[14px] tracking-[0.4em] uppercase block text-neutral-400 font-mono mb-4">
                ARCHITECTURAL HARMONY · LANDS · VILLAS
              </span>

              {/* Big black ROOFLINE + red PROPERTIES subtitle below — no italic red line above */}
              <h1 className="font-serif font-semibold text-neutral-900 leading-[0.85] tracking-tight">
                <span className="block text-[9vw] uppercase text-neutral-900 tracking-tighter leading-none">ROOFLINE</span>
                <span className="block text-[3.0vw] uppercase text-[#E05454] font-light tracking-[0.5em] mt-3">PROPERTIES</span>
              </h1>

              <div className="mt-10 flex flex-col items-center justify-center">
              </div>
            </div>
          </section>

          {/* About Us Section */}
          <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
              
              <div className="md:col-span-5">
                <span className="font-mono text-3xl tracking-widest text-[#E05454] block mb-3 ">About Us</span>
                <h2 className="font-serif italic font-light text-4xl md:text-5xl text-neutral-900 tracking-tight leading-tight">
                  Crafting real estate with <span className="font-semibold not-italic text-[#E05454]">surgical legal precision</span> and architectural grace.
                </h2>
                <p className="mt-6 text-sm text-neutral-500 font-mono">
                 
                </p>
                <button
                  onClick={() => navigateTo('contact')}
                  className="mt-8 px-6 py-3 bg-[#E05454] text-white font-sansserif text-xs tracking-widest  hover:bg-neutral-900 transition-colors rounded-sm outline-none cursor-none block w-fit text-[15.5px]"
                >
                  Enquiry Now
                </button>
              </div>

              <div className="md:col-span-7 space-y-6 text-base text-neutral-600 leading-relaxed font-sans">
                <p className="text-base leading-[1.95] text-[18.5px]">
                  At Roofline Properties, we understand that real estate acquisition is not merely a transaction — it is the physical anchoring of your generational wealth. Whether you are securing DTCP-cleared plots in metropolitan corridors or bespoke seaside villas along East Coast Road, each portfolio option undergoes thirty years of absolute structural and deed audits before reaching your consideration.
                </p>
                <p className="text-base leading-[1.85] text-[18.5px]">
                  Our dedicated advisory team, deep local networks, and concierge-level service ensure that every step — from first inquiry to final registration — is smooth, transparent, and tailored entirely to your investment vision.
                </p>
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                  <div>
                    <span className="block font-serif text-4xl text-[#E05454] font-light leading-none">100%</span>
                    <span className="block text-xs font-mono uppercase text-neutral-800 mt-2 tracking-widest">Client Satisfied</span>
                  </div>
                  <div>
                    <span className="block font-serif text-4xl text-[#E05454] font-light leading-none">50+</span>
                    <span className="block text-xs font-mono uppercase text-neutral-800 mt-2 tracking-widest">Assets Exchanged</span>
                  </div>
                  <div>
                    <span className="block font-serif text-4xl text-[#E05454] font-light leading-none">80+</span>
                    <span className="block text-xs font-mono uppercase text-neutral-800 mt-2 tracking-widest">Happy Clients</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Our Channels / Sectors */}
          <section className="py-24 px-6 md:px-16 bg-gradient-to-b from-gray-50 to-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto space-y-12">
              
              <div className="text-center md:text-left">
                <span className="font-mono text-xs tracking-widest text-[#E05454] uppercase block mb-2 font-semibold"></span>
                <h2 className="font-serif italic font-light  text-3xl md:text-5xl text-neutral-900 tracking-tight">
                  Preeminent Real Estate <span className="font-semibold not-italic  text-[#E05454]">Sectors</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                <div className="bg-white border border-gray-200 p-8 rounded-sm hover:border-[#E05454] transition-all duration-500 space-y-4 shadow-sm group">
                  <div className="w-12 h-[2px] bg-[#E05454] mb-6" />
                  <span className="font-mono text-xs text-[#E05454] font-semibold tracking-widest uppercase block">01 / PLOTS</span>
                  <h3 className="font-serif italic text-2xl text-neutral-900 font-light group-hover:text-[#E05454] transition-colors">Ground Asset Parcels</h3>
                  <p className="text-sm text-neutral-600 text-[15.5px] leading-relaxed font-sans">
                    Premium gated community plots strategically chosen inside growing high-investment zones around the city corridors. Complete with dual-side streetlights and independent patta deeds.
                  </p>
                  <button 
                    onClick={() => navigateTo('plots')}
                    className="text-[12px] uppercase font-Arial tracking-wider font-semibold border-b border-neutral-900 hover:border-[#E05454] hover:text-[#E05454] pt-2 pb-0.5 transition-colors cursor-none block"
                  >
                    Explore Gated Lands &rarr;
                  </button>
                </div>

                <div className="bg-white border border-gray-200 p-8 rounded-sm hover:border-[#E05454] transition-all duration-500 space-y-4 shadow-sm group">
                  <div className="w-12 h-[2px] bg-[#E05454] mb-6" />
                  <span className="font-mono text-xs text-[#E05454] font-semibold tracking-widest uppercase block">02 / PROPERTIES</span>
                  <h3 className="font-serif italic text-2xl text-neutral-900 font-light group-hover:text-[#E05454] transition-colors">Custom Masterpieces</h3>
                  <p className="text-sm text-[15.5px] text-neutral-600 leading-relaxed font-sans">
                    Architecturally breathtaking luxury villas, sky bungalows, and minimal courtyards in Boat Club Road and Mylapore designed to exceed the boundaries of modern aesthetic styles.
                  </p>
                  <button 
                    onClick={() => navigateTo('properties')}
                    className="text-[12px] uppercase font-Arial tracking-wider font-semibold border-b border-neutral-900 hover:border-[#E05454] hover:text-[#E05454] pt-2 pb-0.5 transition-colors cursor-none block"
                  >
                    View Crafted Estates &rarr;
                  </button>
                </div>

                <div className="bg-white border border-gray-200 p-8 rounded-sm hover:border-[#E05454] transition-all duration-500 space-y-4 shadow-sm group">
                  <div className="w-12 h-[2px] bg-[#E05454] mb-6" />
                  <span className="font-mono text-xs text-[#E05454] font-semibold tracking-widest uppercase block">03 / RENTALS</span>
                  <h3 className="font-serif italic text-2xl text-neutral-900 font-light group-hover:text-[#E05454] transition-colors">High-End Urban Leases</h3>
                  <p className="text-sm text-[15.5px] text-neutral-600 leading-relaxed font-sans">
                    Secluded furnished apartments and double-tier architectural lofts near prominent tech parks and beaches, featuring biometric locks and 24/7 high-capacity back-up.
                  </p>
                  <button 
                    onClick={() => navigateTo('rent')}
                    className="text-[12px] uppercase font-arial tracking-wider font-semibold border-b border-neutral-900 hover:border-[#E05454] hover:text-[#E05454] pt-2 pb-0.5 transition-colors cursor-none block"
                  >
                    Browse Luxury Rentals &rarr;
                  </button>
                </div>

              </div>
            </div>
          </section>

          {/* OUR PROJECTS Section */}
          <section className="py-24 px-6 md:px-16 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
                <div>
                  <span className="font-mono text-xs tracking-widest text-[#E05454] md:text-3xl  block mb-2 font-bold"></span>
                  <h2 className="font-serif italic font-light  text-[#E05454] text-3xl md:text-5xl text-neutral-900 tracking-tight">
                    Our <span className="font-semibold not-italic  text-[#E05454]">Projects</span>
                  </h2>
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {OUR_PROJECTS.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="group relative overflow-hidden rounded-sm border border-gray-200 hover:border-[#E05454] transition-all duration-500 shadow-sm"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={proj.image}
                        alt={proj.name}
                        className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="font-serif italic font-light text-2xl text-white leading-tight">{proj.name}</h3>
                        <p className="text-xs font-mono text-white/70 mt-1">{proj.location}</p>
                      </div>
                    </div>
                    <div className="p-6 bg-white">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">{proj.year}</span>
                      </div>
                      <p className="text-sm text-neutral-600 leading-relaxed font-sans text-[15.8px]">{proj.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* WHY CHOOSE US Section */}
          <section className="py-24 px-6 md:px-16 bg-[#1D1916]">
            <div className="max-w-7xl mx-auto">
              
              <div className="mb-14 text-center">
                <span className="font-Arial text-xs tracking-widest text-[#E05454] uppercase block mb-2 font-semibold">Our Advantage</span>
                <h2 className="font-serif italic font-light text-3xl md:text-5xl text-white tracking-tight">
                  Why Choose <span className="font-semibold not-italic text-[#E05454]">Roofline Properties</span>
                </h2>
                <p className="mt-4 text-sm text-white/60 max-w-xl mx-auto font-sans leading-relaxed">
                  We don't just sell real estate. We engineer certainty, clarity, and confidence into every transaction.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <div
                    key={item.number}
                    className="border border-white/10 p-8 rounded-sm hover:border-[#E05454]/60 transition-all duration-500 group"
                  >
                    <span className="font-mono text-4xl font-light text-[#E05454]/30 group-hover:text-[#E05454]/60 transition-colors block mb-4 leading-none">{item.number}</span>
                    <h3 className="font-serif italic text-xl text-white font-light mb-3 group-hover:text-[#E05454] transition-colors">{item.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed font-sans text-[15px]">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-10 py-4 bg-[#E05454] text-white font-sansserif text-xs tracking-widest uppercase hover:bg-white hover:text-neutral-900 transition-colors rounded-sm outline-none cursor-none text-[13.5px]"
                >
                  START YOUR JOURNEY
                </button>
              </div>

            </div>
          </section>

          {/* Featured Listings Preview */}
          <section className="py-24 px-6 md:px-16 border-t border-gray-100">
            <div className="max-w-7xl mx-auto">
              <div className="mb-14">
                <span className="font-Arial text-xs tracking-widest text-[#E05454] uppercase block mb-2 font-semibold "></span>
                <h2 className="font-serif italic font-light text-3xl md:text-5xl text-neutral-900 tracking-tight">
                  Featured <span className="font-semibold not-italic text-[#E05454]">Listings</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[PLOTS_DATA[0], PROPERTIES_DATA[0], RENT_DATA[0]].map((item, idx) => (
                  <div
                    key={item.id}
                    className="group bg-neutral-50 border border-neutral-200 p-4 rounded-sm hover:border-[#E05454] transition-all duration-500 shadow-sm"
                  >
                  <div className="relative aspect-video overflow-hidden rounded-sm mb-4">
                      <img src={cardImages[item.id] || item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute bottom-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                        <label className="bg-white/90 hover:bg-white text-neutral-800 text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm cursor-pointer shadow-sm border border-neutral-200 transition-colors">
                          CHANGE
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCardImageUpload(item.id, f); e.target.value = ''; }} />
                        </label>
                        {cardImages[item.id] && (
                          <button onClick={(e) => { e.stopPropagation(); handleCardImageReset(item.id); }} className="bg-[#E05454]/90 hover:bg-[#E05454] text-white text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm shadow-sm transition-colors cursor-none">
                            RESET
                          </button>
                        )}
                      </div>
                    </div>
                    <h3 className="font-serif italic text-xl text-neutral-900 font-light mb-1 group-hover:text-[#E05454] transition-colors">{item.name}</h3>
                    <p className="text-xs font-mono text-neutral-400 mb-3">{item.location}</p>
                    <div className="flex justify-between items-center border-t border-neutral-100 pt-3">
                      <span className="font-serif italic text-lg text-[#E05454] font-bold">{item.price}</span>
                      <button
                        onClick={() => navigateTo(['plots','properties','rent'][idx])}
                        className="text-[11px] font-arial tracking-widest text-neutral-900 hover:text-[#E05454] uppercase border-b border-neutral-900 hover:border-[#E05454] pb-0.5 transition-all cursor-none"
                      >
                        VIEW MORE &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      )}

      {/* ========= PLOTS PAGE ========= */}
      {currentPage === 'plots' && (
        <section className="pt-36 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="border-b border-neutral-100 pb-8 mb-12 text-center">
            <span className="font-Arial  text-xs tracking-widest text-[#E05454] block mb-2 uppercase font-semibold text-[16px]">CATEGORY DEPT</span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl text-[#E05454] tracking-tight">
              Premium <span className="font-semibold not-italic">Plots</span>
            </h1>
            <p className="text-base text-neutral-600 max-w-lg mt-4 leading-relaxed font-sans mx-auto">
              DTCP and CMDA approved, strictly legally audited ground assets located around preeminent layouts in Chennai corridors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {PLOTS_DATA.map((plot, idx) => (
              <div
                key={plot.id}
                onMouseEnter={() => { setHoveredCardId(plot.id); setIsPointerHovered(true); }}
                onMouseLeave={() => { setHoveredCardId(null); setIsPointerHovered(false); }}
                style={getCardScatterStyle(idx)}
                className="bg-neutral-50/70 border border-neutral-200/80 p-4 shadow-md hover:border-[#E05454]/40 hover:shadow-lg transition-all duration-500 flex flex-col justify-between group overflow-hidden rounded-sm"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-neutral-200 rounded-sm">
                  <img src={cardImages[plot.id] || plot.image} alt={plot.name} className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <div className="absolute bottom-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <label className="bg-white/90 hover:bg-white text-neutral-800 text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm cursor-pointer shadow-sm border border-neutral-200 transition-colors">
                      CHANGE
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCardImageUpload(plot.id, f); e.target.value = ''; }} />
                    </label>
                    {cardImages[plot.id] && (
                      <button onClick={(e) => { e.stopPropagation(); handleCardImageReset(plot.id); }} className="bg-[#E05454]/90 hover:bg-[#E05454] text-white text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm shadow-sm transition-colors cursor-none">
                        RESET
                      </button>
                    )}
                  </div>
                </div>
                <div className="pt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-[#E05454] font-semibold tracking-widest block uppercase mb-1.5">{plot.size}</span>
                    <h3 className="font-serif italic font-light text-3xl text-neutral-900 group-hover:text-[#E05454] transition-colors leading-tight mb-3">{plot.name}</h3>
                    <p className="text-sm text-neutral-500 font-mono mb-4">{plot.location}</p>
                    <p className="text-sm text-neutral-700 leading-relaxed mb-6 font-sans border-t border-neutral-100 pt-4 min-h-[4.5rem]">{plot.desc}</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-neutral-100 pt-4 mt-auto">
                    <div>
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase"></span>
                      <span className="font-sans poppins text-2xl text-[#E05454] font-bold">{plot.price} <small className="text-[11px] font-mono text-neutral-400 not-italic">onwards</small></span>
                    </div>
                    <button onClick={() => navigateTo('contact')} className="text-xs font-Arial tracking-widest text-neutral-900 hover:text-[#E05454] uppercase border-b border-neutral-900 hover:border-[#E05454] pb-1 transition-all outline-none cursor-none">
                      BOOK NOW
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========= PROPERTIES PAGE ========= */}
      {currentPage === 'properties' && (
        <section className="pt-36 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="border-b border-neutral-100 pb-8 mb-12 text-center">
            <span className="font-Arial text-xs tracking-widest text-[#E05454] block mb-2 uppercase font-semibold text-[16px]">ESTATE ARCHIVES</span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl text-[#E05454] tracking-tight">
              Designed <span className="font-semibold not-italic">Properties</span>
            </h1>
            <p className="text-base text-neutral-600 max-w-lg mt-4 leading-relaxed font-sans mx-auto">
              Curated luxurious villas, preeminent apartments, and secluded custom duplex penthouses built around pristine layouts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {PROPERTIES_DATA.map((prop, idx) => (
              <div
                key={prop.id}
                onMouseEnter={() => { setHoveredCardId(prop.id); setIsPointerHovered(true); }}
                onMouseLeave={() => { setHoveredCardId(null); setIsPointerHovered(false); }}
                style={getCardScatterStyle(idx)}
                className="bg-neutral-50/70 border border-neutral-200/80 p-4 shadow-md hover:border-[#E05454]/40 hover:shadow-lg transition-all duration-500 flex flex-col justify-between group overflow-hidden rounded-sm"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-neutral-200 rounded-sm">
                  <img src={cardImages[prop.id] || prop.image} alt={prop.name} className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <div className="absolute bottom-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <label className="bg-white/90 hover:bg-white text-neutral-800 text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm cursor-pointer shadow-sm border border-neutral-200 transition-colors">
                      CHANGE
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCardImageUpload(prop.id, f); e.target.value = ''; }} />
                    </label>
                    {cardImages[prop.id] && (
                      <button onClick={(e) => { e.stopPropagation(); handleCardImageReset(prop.id); }} className="bg-[#E05454]/90 hover:bg-[#E05454] text-white text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm shadow-sm transition-colors cursor-none">
                        RESET
                      </button>
                    )}
                  </div>
                </div>
                <div className="pt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-[#E05454] font-semibold tracking-widest block uppercase mb-1.5">{prop.size}</span>
                    <h3 className="font-serif italic font-light text-3xl text-neutral-900 group-hover:text-[#E05454] transition-colors leading-tight mb-3">{prop.name}</h3>
                    <p className="text-sm text-neutral-500 font-mono mb-4">{prop.location}</p>
                    <p className="text-sm text-neutral-700 leading-relaxed mb-6 font-sans border-t border-neutral-100 pt-4 min-h-[4.5rem]">{prop.desc}</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-neutral-100 pt-4 mt-auto">
                    <div>
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase"></span>
                      <span className="font-Arial text-2xl text-[#E05454] font-bold">{prop.price}</span>
                    </div>
                    <button onClick={() => navigateTo('contact')} className="text-xs font-arial tracking-widest text-neutral-900 hover:text-[#E05454] uppercase border-b border-neutral-900 hover:border-[#E05454] pb-1 transition-all outline-none cursor-none">
                      REQUEST VISIT
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========= RENT PAGE ========= */}
      {currentPage === 'rent' && (
        <section className="pt-36 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="border-b border-neutral-100 pb-8 mb-12 text-center">
            <span className="font-Aria; text-xs tracking-widest text-[#E05454] block mb-2 uppercase font-semibold text-[16px]">LUXURY LEASING</span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl text-[#E05454] tracking-tight">
              High-End <span className="font-semibold not-italic">Rentals</span>
            </h1>
            <p className="text-base text-neutral-600 max-w-lg mt-4 leading-relaxed font-sans mx-auto">
              Carefully preserved furnished duplex lofts, beachside boutique layouts, and residential villa leases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {RENT_DATA.map((rent, idx) => (
              <div
                key={rent.id}
                onMouseEnter={() => { setHoveredCardId(rent.id); setIsPointerHovered(true); }}
                onMouseLeave={() => { setHoveredCardId(null); setIsPointerHovered(false); }}
                style={getCardScatterStyle(idx)}
                className="bg-neutral-50/70 border border-neutral-200/80 p-4 shadow-md hover:border-[#E05454]/40 hover:shadow-lg transition-all duration-500 flex flex-col justify-between group overflow-hidden rounded-sm"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-neutral-200 rounded-sm">
                  <img src={cardImages[rent.id] || rent.image} alt={rent.name} className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <div className="absolute bottom-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <label className="bg-white/90 hover:bg-white text-neutral-800 text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm cursor-pointer shadow-sm border border-neutral-200 transition-colors">
                      CHANGE
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCardImageUpload(rent.id, f); e.target.value = ''; }} />
                    </label>
                    {cardImages[rent.id] && (
                      <button onClick={(e) => { e.stopPropagation(); handleCardImageReset(rent.id); }} className="bg-[#E05454]/90 hover:bg-[#E05454] text-white text-[9px] font-mono tracking-widest uppercase px-2 py-1 rounded-sm shadow-sm transition-colors cursor-none">
                        RESET
                      </button>
                    )}
                  </div>
                </div>
                <div className="pt-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-[#E05454] font-semibold tracking-widest block uppercase mb-1.5">{rent.size}</span>
                    <h3 className="font-serif italic font-light text-3xl text-neutral-900 group-hover:text-[#E05454] transition-colors leading-tight mb-3">{rent.name}</h3>
                    <p className="text-sm text-neutral-500 font-mono mb-4">{rent.location}</p>
                    <p className="text-sm text-neutral-700 leading-relaxed mb-6 font-sans border-t border-neutral-100 pt-4 min-h-[4.5rem]">{rent.desc}</p>
                  </div>
                  <div className="flex justify-between items-center border-t border-neutral-100 pt-4 mt-auto">
                    <div>
                      <span className="block text-[9px] font-mono text-neutral-400 uppercase">MONTHLY LEASE</span>
                      <span className="font-serif italic text-2xl text-[#E05454] font-bold">{rent.price}</span>
                    </div>
                    <button onClick={() => navigateTo('contact')} className="text-xs font-Arial tracking-widest text-neutral-900 hover:text-[#E05454] uppercase border-b border-neutral-900 hover:border-[#E05454] pb-1 transition-all outline-none cursor-none">
                      DRAFT AGENT
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========= FAQ PAGE ========= */}
      {currentPage === 'faq' && (
        <section className="pt-36 px-6 md:px-16 max-w-4xl mx-auto">
          <div className="border-b border-neutral-100 pb-8 mb-12 text-center">
            <span className="font-Arial text-xs tracking-widest text-[#E05454] block mb-2 uppercase font-semibold text-[16px]">ANY RELATED QUESTIONS ?</span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl text-[#E05454] tracking-tight">
              Frequently <span className="font-semibold not-italic">Asked Questions</span>
            </h1>
            <p className="text-base text-neutral-600 max-w-md mt-4 leading-relaxed font-sans mx-auto text-[17px]">
              Clear parameters regarding buying , selling the lands , get touch with us !!
            </p>
          </div>
          <div className="space-y-6">
            {FAQ_DATA.map((faq) => (
              <div key={faq.id} className="bg-neutral-50/70 border border-neutral-200/80 p-6 md:p-8 rounded-sm hover:border-[#E05454]/40 transition-all duration-500">
                <h3 className="font-serif italic font-light text-2xl md:text-3xl text-[#E05454] mb-3 leading-snug">{faq.q}</h3>
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-sans border-t border-neutral-150 pt-3">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 bg-neutral-50 border border-neutral-200 p-8 text-center rounded-sm">
            <h4 className="font-serif italic text-2xl text-neutral-900 mb-2">Still have any questions?</h4>
            <p className="text-sm text-neutral-600 mb-6 max-w-lg mx-auto leading-relaxed text-[17px]">
              We respond to private  mail lines within an hours. Connect with Roofline advisors immediately.
            </p>
            <button onClick={() => navigateTo('contact')} className="px-8 py-3 bg-[#E05454] text-white font-Arial text-xs tracking-widest uppercase hover:bg-neutral-900 transition-colors block mx-auto rounded-sm outline-none cursor-none text-[15px]">
              Contact Us
            </button>
          </div>
        </section>
      )}

      {/* ========= CONTACT PAGE ========= */}
      {currentPage === 'contact' && (
        <section className="pt-36 px-6 md:px-16 max-w-7xl mx-auto">
          {/* Contact Us Title */}
          <div className="text-center mb-20 pb-12 border-b border-neutral-100">
            <span className="font-Arial text-xs tracking-widest text-[#E05454] block mb-3 uppercase font-semibold text-[16px]">GET IN TOUCH</span>
            <h1 className="font-serif italic font-light text-5xl md:text-7xl text-neutral-900 tracking-tight leading-none">
              Contact <span className="font-semibold not-italic text-[#E05454]">Us</span>
            </h1>
            <p className="text-base text-neutral-500 max-w-xl mt-6 leading-relaxed font-sans mx-auto text-[17px]">
              Our concierge team is available six days a week to guide you through acquisitions, site tours, and investment advisory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4 space-y-10">
              <div>
                <span className="font-arial text-xs tracking-widest text-[#E05454] block mb-2 uppercase font-semibold text-[15px]">VIsit to our office</span>
                <h2 className="font-serif italic font-light text-4xl md:text-6xl text-[#E05454] tracking-tight leading-none">
                  Draft <span className="font-semibold not-italic">Architects</span>
                </h2>
                <p className="text-base text-neutral-900 leading-relaxed font-sans ">
                  Arrange secure site tours, discuss investment bounds, or catalog your own architectural masterpiece with our private listing representatives.
                </p>
              </div>
              <div className="space-y-6 pt-6 border-t border-neutral-200 text-xs font-mono text-neutral-600">
                <div>
                  <span className="text-[14px] text-neutral-400 block uppercase tracking-widest mb-1.5">ADDRESS</span>
                  <p className="font-sans leading-relaxed text-sm text-neutral-900 text-[16px]">
                    Plot 14, Zenith Corporate Tower,<br />
                    Nawaz Road, Chennai
                  </p>
                </div>
                <div>
                  <span className="text-[14px] text-neutral-400 block uppercase tracking-widest mb-1.5">EMAIL</span>
                  <p className="text-sm">
                    <a className="hover:text-[#E05454] transition-colors block text-neutral-900 text-[18px] ">hello@rooflineproperties.in</a>
                  </p>
                </div>
                <div>
                  <span className="text-[14px] text-neutral-400 block uppercase tracking-widest mb-1.5">PHONE</span>
                  <p className="text-sm">
                    <a  className="hover:text-[#E05454] transition-colors block text-neutral-900 text-[17px]">+91 87654 32190</a>
                  </p>
                </div>
                <div>
                  <span className="text-[14px] text-neutral-400 block uppercase tracking-widest mb-1.5">OFFICE HOURS</span>
                  <p className="font-sans text-sm text-neutral-900 text-[16px]" >
                    Monday — Saturday: 09:00 am to 7:00 pm
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 bg-neutral-50 border border-neutral-200 p-8 md:p-13 rounded-sm shadow-md">
              <span className="font-TimesNewRoman text-xs tracking-widest text-[#E05454] font-semibold uppercase block mb-6 text-[17px]">CONTACT FORM</span>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-Arial uppercase tracking-widest text-neutral-600 mb-2 font-semibold">Your Full Name *</label>
                  <input type="text" required value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} className="w-full bg-white border border-neutral-300 focus:border-[#E05454] focus:ring-1 focus:ring-[#E05454] py-3 px-4 text-sm outline-none transition-all font-sans text-neutral-900 rounded-sm" placeholder="E.g., Arjun Ramanujam" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-arial uppercase tracking-widest text-neutral-600 mb-2 font-semibold">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      onKeyDown={(e) => {
                        const v = (e.target as HTMLInputElement).value;
                        const done = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.(?:com|net|org|in|io|edu|gov|info|biz)$/.test(v);
                        if (done && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
                          e.preventDefault();
                          (e.target as HTMLInputElement).setCustomValidity('No extra characters after domain extension');
                          (e.target as HTMLInputElement).reportValidity();
                        } else {
                          (e.target as HTMLInputElement).setCustomValidity('');
                        }
                      }}
                      pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.(?:com|net|org|in|io|edu|gov|info|biz)$"
                      autoComplete="email"
                      className="w-full bg-white border border-neutral-300 focus:border-[#E05454] focus:ring-1 focus:ring-[#E05454] py-3 px-4 text-sm outline-none transition-all font-sans text-neutral-900 rounded-sm"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-arial uppercase tracking-widest text-neutral-600 mb-2 font-semibold">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setContactForm({ ...contactForm, phone: digits });
                      }}
                      onKeyDown={(e) => {
                        const allowed = ['Backspace','Delete','ArrowLeft','ArrowRight','Tab','Home','End'];
                        if (!allowed.includes(e.key) && !/^\d$/.test(e.key)) {
                          e.preventDefault();
                        }
                        const current = (e.target as HTMLInputElement).value.replace(/\D/g, '');
                        if (current.length >= 10 && /^\d$/.test(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      onBlur={(e) => {
                        const digits = e.target.value.replace(/\D/g, '');
                        if (digits.length !== 10) {
                          e.target.setCustomValidity('Please enter exactly 10 digits');
                          e.target.reportValidity();
                        } else {
                          e.target.setCustomValidity('');
                        }
                      }}
                      maxLength={10}
                      pattern="\d{10}"
                      className="w-full bg-white border border-neutral-300 focus:border-[#E05454] focus:ring-1 focus:ring-[#E05454] py-3 px-4 text-sm outline-none transition-all font-sans text-neutral-900 rounded-sm"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-arial uppercase tracking-widest text-neutral-600 mb-2 font-bold">Interest Target *</label>
                  <select value={contactForm.interest} onChange={(e) => setContactForm({ ...contactForm, interest: e.target.value })} className="w-full bg-white border border-neutral-300 focus:border-[#E05454] py-3 px-4 text-sm outline-none transition-all font-Arial  tracking-widest text-neutral-800 rounded-sm cursor-none">
                    <option value="Plots">Buying Premium Land Plots</option>
                    <option value="Properties">Acquiring Private Luxury Properties</option>
                    <option value="Rent">High-End Rental Lease</option>
                    <option value="Custom">Custom Architectural Advisory Desk</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-arial uppercase tracking-widest text-neutral-600 mb-2 font-semibold">Message / Request Parameters *</label>
                  <textarea rows={4} required value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="w-full bg-white border border-neutral-300 focus:border-[#E05454] focus:ring-1 focus:ring-[#E05454] py-3 px-4 text-sm outline-none transition-all font-sans text-neutral-900 resize-none rounded-sm" placeholder="Please explain the required one ." />
                </div>
                <button type="submit" onMouseEnter={() => setIsPointerHovered(true)} onMouseLeave={() => setIsPointerHovered(false)} className="w-full bg-[#E05454] text-white hover:bg-neutral-900 transition-colors py-4 text-sm font-mono tracking-[0.3em] uppercase rounded-sm font-semibold outline-none focus:outline-none cursor-none">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Bottom architectural banner for inner pages */}
      {currentPage !== 'home' && (
        <section className="mt-24 w-full h-[360px] relative overflow-hidden select-none">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600" alt="Scenic luxury architectural photography" className="w-full h-full object-cover grayscale brightness-90 contrast-125" />
          <div className="absolute inset-0 bg-neutral-900/40 flex flex-col justify-center items-center p-6 text-center">
            <span className="text-xs tracking-[0.4em] font-mono text-white uppercase block mb-3 font-semibold">ROOFLINE PROPERTIES</span>
            <h2 className="font-serif italic font-light text-3xl md:text-5xl text-white max-w-2xl leading-relaxed">
              Where human scale meets absolute architectural mastery.
            </h2>
          </div>
        </section>
      )}

      {/* Success modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-neutral-900/60 z-[999] flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white max-w-lg w-full p-8 md:p-12 text-center rounded-sm border border-[#E05454] shadow-2xl relative">
            <span className="text-xs font-mono text-[#E05454] tracking-widest uppercase block mb-2 font-semibold"> Thank You</span>
            <h3 className="font-serif italic font-normal text-3xl md:text-4xl text-neutral-900 tracking-tight mb-4 text-[#E05454]">Booking Successful</h3>
            <p className="text-sm text-neutral-600 leading-relaxed font-sans mb-7 ">
              Our Team  will reach out you soon !
            </p>
            <button onClick={() => setShowSuccessModal(false)} onMouseEnter={() => setIsPointerHovered(true)} onMouseLeave={() => setIsPointerHovered(false)} className="px-8 py-3 bg-[#E05454] text-white hover:bg-neutral-900 transition-colors text-xs font-mono tracking-widest uppercase rounded-sm outline-none cursor-none">
              CLOSE
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-24 border-t border-neutral-200 pt-16 px-6 md:px-12 bg-neutral-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-12">
          <div className="md:col-span-4 space-y-4">
            <span className="font-serif italic font-light text-3xl text-[#E05454] block tracking-wide">Roofline properties</span>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-xs font-sans text-[16px]">
              Exclusive investment plots development, high-end private villas acquisitions, and structured architectural tenant rentals in prime Chennai sectors.
            </p>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs font-mono tracking-widest text-[#E05454] text-[17px] uppercase mb-4 font-Arial">ACQUISITIONS</h4>
            <ul className="space-y-3 text-sm text-neutral-700 font-Sansserif text-[16px]">
              <li><button onClick={() => navigateTo('plots')} className="hover:text-[#E05454] transition-colors outline-none cursor-none">PLOTS DEPT</button></li>
              <li><button onClick={() => navigateTo('properties')} className="hover:text-[#E05454] transition-colors outline-none cursor-none">PROPERTIES</button></li>
              <li><button onClick={() => navigateTo('rent')} className="hover:text-[#E05454] transition-colors outline-none cursor-none">RENTALS LEASE</button></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="text-xs font-mono tracking-widest text-[#E05454] text-[17px] uppercase mb-4 font-Arial">INFORMATION</h4>
            <ul className="space-y-3 text-sm text-neutral-700 font-sanserf text-[16px]">
              <li><button onClick={() => navigateTo('faq')} className="hover:text-[#E05454] transition-colors outline-none cursor-none">FAQ GUIDE</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-[#E05454] transition-colors outline-none cursor-none">CONTACT AGENTS</button></li>
            </ul>
          </div>
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono tracking-widest text-[#E05454] uppercase mb-4 font-arial text-[17px]">CONTACT</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-6 text-[#E05454] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <p className="font-sans text-sm text-neutral-600 leading-relaxed text-[16.5px]">
                  Plot 14, Zenith Corporate Tower,<br />
                  Nawaz Road, Chennai
                </p>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#E05454] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="tel:+918765432190" className="text-sm font-Arial text-neutral-600 hover:text-[#E05454] transition-colors text-[16.5px]">+91 87654 32190</a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-6 text-[#E05454] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:hello@rooflineproperties.in" className="text-sm font-sanserif text-neutral-600 hover:text-[#E05454] transition-colors text-[17px]">hello@rooflineproperties.in</a>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-4 h-5 text-[#E05454] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 26 26"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-sm font-Arial text-neutral-600 text-[16px]">Mon — Sat: 09:00 am to 7:00 pm</p>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-neutral-200 py-6">
          <p className="text-xs font-arial text-neutral-700 text-center text-[17px]">@2026 Roofline. All rights reserved</p>
        </div>
      </footer>

    </div>
  );
}

// Shared training data used across the landing page and details page
import beekeeping1Img from '../assets/trainings/beekeeping-1/1.jpg';
import recap1Img from '../assets/trainings/beekeeping-1/training-recap-1.jpg';
import recap2Img from '../assets/trainings/beekeeping-1/training-recap-2.jpg';
import recap3Img from '../assets/trainings/beekeeping-1/training-recap-3.jpg';
import beekeeping2Img from '../assets/trainings/beekeeping-2/1.jpg';
import recapB2_1Img from '../assets/trainings/beekeeping-2/training-recap-1.jpg';
import recapB2_2Img from '../assets/trainings/beekeeping-2/training-recap-2.jpg';
import recapB2_3Img from '../assets/trainings/beekeeping-2/training-recap-3.jpg';
import beekeeping3Img from '../assets/trainings/beekeeping-3/1.jpg';
import recapB3_2Img from '../assets/trainings/beekeeping-3/2.jpg';
import recapB3_3Img from '../assets/trainings/beekeeping-3/3.jpg';
import recapB3_4Img from '../assets/trainings/beekeeping-3/4.jpg';
import recapB3_5Img from '../assets/trainings/beekeeping-3/5.jpg';
import recapB3_6Img from '../assets/trainings/beekeeping-3/6.jpg';
import recapB3_7Img from '../assets/trainings/beekeeping-3/7.jpg';
import recapB3_8Img from '../assets/trainings/beekeeping-3/8.jpg';

export type MaterialType = 'PDF' | 'PPT' | 'Video' | 'Doc';

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  instructor?: string;
}

export interface Material {
  name: string;
  type: MaterialType;
  url: string;
}

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface Training {
  id: number;
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  status: 'Upcoming' | 'Completed';
  seats: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  levelColor: string;
  image: string;
  maxParticipants: number;
  description: string;
  schedule: ScheduleItem[];
  materials: Material[];
  galleryImages: GalleryImage[];
  galleryUrl: string;
  certificateUrl: string;
  formUrl: string;
}

export const trainingsData: Training[] = [
  {
    id: 1,
    slug: 'beekeeping-training-series',
    title: 'Beekeeping Training Series',
    date: 'May 10-12, 2026',
    time: '09:00 AM – 05:00 PM',
    location: 'DMMMSU-NARTDI, Bacnotan, La Union',
    status: 'Upcoming',
    seats: 12,
    level: 'Beginner',
    levelColor: 'from-emerald-400 to-teal-500',
    image: beekeeping1Img,
    maxParticipants: 20,
    description: 'This full-day immersive workshop is designed for those with little to no beekeeping experience. You\'ll learn how colonies are structured, how to safely handle bees, and how to set up your very first hive. Our certified apiarists will guide you through live demonstrations, hands-on inspections, and practical first-steps in sustainable beekeeping.',
  schedule: [
  {
    "time": "08:00 AM",
    "title": "Registration",
    "description": "Arrival of participants and registration facilitated by NARTDI staff.",
    "instructor": "NARTDI Staff"
  },
  {
    "time": "08:30 AM",
    "title": "Opening Program",
    "description": "Invocation, National Anthem, DMMMSU Hymn, Audio-Visual Presentation, and Opening Remarks by Dr. Joseph A. Panas.",
    "instructor": "Dr. Joseph A. Panas"
  },
  {
    "time": "09:00 AM",
    "title": "Apiary Orientation",
    "description": "Orientation on training flow, safety guidelines, and introduction of facilitators and participants.",
    "instructor": "Dr. Ellen Rivera"
  },
  {
    "time": "10:00 AM",
    "title": "Honeybee Biology",
    "description": "Lecture on honeybee anatomy, colony structure, and roles of queen, workers, and drones.",
    "instructor": "Dr. Ellen Rivera"
  },
  {
    "time": "12:00 NN",
    "title": "Lunch Break",
    "description": "Participants break for lunch."
  },
  {
    "time": "01:00 PM",
    "title": "Beekeeping Tools, Equipment, and Hive Construction",
    "description": "Overview and demonstration of essential beekeeping tools and proper hive setup by Engr. Rowel M. Munar.",
    "instructor": "Engr. Rowel M. Munar"
  },
  {
    "time": "02:00 PM",
    "title": "Hive Management",
    "description": "Discussion on colony management, hive maintenance, and inspection techniques by Mr. MacDonald C. Acosta.",
    "instructor": "Mr. MacDonald C. Acosta"
  },
  {
    "time": "03:30 PM",
    "title": "Bee Pasture Management",
    "description": "Lecture on selecting and maintaining nectar and pollen sources for sustainable beekeeping.",
    "instructor": "Dr. Ellen Rivera"
  },
  {
    "time": "08:30 AM",
    "title": "Lecture on Honeybee Diseases",
    "description": "Identification, prevention, and management of common bee diseases by Mr. David T. De Castro.",
    "instructor": "Mr. David T. De Castro"
  },
  {
    "time": "10:00 AM",
    "title": "Lecture on Varroa Mites",
    "description": "Understanding Varroa mite infestation, monitoring, and control strategies by Dr. Joseph A. Panas.",
    "instructor": "Dr. Joseph A. Panas"
  },
  {
    "time": "12:00 NN",
    "title": "Lunch Break",
    "description": "Participants break for lunch."
  },
  {
    "time": "01:00 PM",
    "title": "Lecture on Bee Predators",
    "description": "Common predators of honeybees and strategies to protect colonies, presented by Mr. MacDonald C. Acosta.",
    "instructor": "Mr. MacDonald C. Acosta"
  },
  {
    "time": "02:00 PM",
    "title": "Benefits and Opportunities of Beekeeping",
    "description": "Exploring livelihood opportunities, products, and enterprise potential in beekeeping by Mr. Arvin C. Tuyan.",
    "instructor": "Mr. Arvin C. Tuyan"
  },
  {
    "time": "03:30 PM",
    "title": "Economics of Beekeeping",
    "description": "Cost analysis, investment requirements, and profitability of beekeeping operations.",
    "instructor": "Dr. Ellen Rivera"
  },
  {
    "time": "08:30 AM",
    "title": "Practicum: Apiary Management",
    "description": "Hands-on training in hive handling, inspection, and basic colony management facilitated by Mr. Mark Anthony T. Santiago.",
    "instructor": "Mr. Mark Anthony T. Santiago"
  },
  {
    "time": "12:00 NN",
    "title": "Lunch Break",
    "description": "Participants break for lunch."
  },
  {
    "time": "01:00 PM",
    "title": "Post-Test and Training Evaluation",
    "description": "Assessment of knowledge gained and collection of participant feedback.",
    "instructor": "Dr. Ellen Rivera"
  },
  {
    "time": "02:00 PM",
    "title": "Open Forum",
    "description": "Participants engage in discussion and clarification with all resource persons.",
    "instructor": "Dr. Ellen Rivera"
  },
  {
    "time": "03:00 PM",
    "title": "Closing Program",
    "description": "Impressions, responses, awarding of certificates, closing remarks, prayer, and final audio-visual presentation.",
    "instructor": "Dr. Ellen Rivera"
  }
],
    materials: [
      { name: 'Beginner Beekeeping Handbook', type: 'PDF', url: '#' },
      { name: 'Hive Assembly Slide Deck', type: 'PPT', url: '#' },
      { name: 'Bee Biology Overview Video', type: 'Video', url: '#' },
      { name: 'Safety Protocols Checklist', type: 'Doc', url: '#' },
    ],
    galleryImages: [
      { src: recap1Img, caption: 'Hive inspection warm-up' },
      { src: recap2Img, caption: 'Live colony demo' },
      { src: recap3Img, caption: 'Participants suiting up' },
    ],
    galleryUrl: '#',
    certificateUrl: '#',
    formUrl: '#',
  },
  {
    id: 2,
    slug: 'advanced-bee-breeding',
    title: 'Advanced Bee Breeding',
    date: 'May 02, 2026',
    time: '09:00 AM – 05:00 PM',
    location: 'DMMMSU-NARTDI, Bacnotan, La Union',
    status: 'Upcoming',
    seats: 6,
    level: 'Advanced',
    levelColor: 'from-amber-400 to-orange-500',
    image: beekeeping2Img,
    maxParticipants: 15,
    description: 'Designed for experienced beekeepers ready to deepen their hive management expertise. This workshop covers advanced colony assessment, disease diagnostics, split timing, and mite treatment strategies. Participants will work directly with thriving and at-risk colonies under expert supervision, gaining the hands-on confidence needed to manage multiple hives through the seasons.',
    schedule: [
      {
        time: '10:00 AM',
        title: 'Advanced Colony Assessment',
        description: 'Signs of a healthy vs struggling colony, brood pattern reading, and queen status identification.',
        instructor: 'Master Apiarist James Quint',
      },
      {
        time: '11:00 AM',
        title: 'Varroa Mite Management',
        description: 'Monitoring counts, oxalic acid treatments, and integrated pest management (IPM) strategies.',
        instructor: 'Master Apiarist James Quint',
      },
      {
        time: '12:00 PM',
        title: 'Colony Splitting Techniques',
        description: 'When and how to split a booming colony to prevent swarming and expand your apiary.',
        instructor: 'Master Apiarist James Quint',
      },
      {
        time: '01:00 PM',
        title: 'Lunch Break',
        description: 'Catered lunch. Informal discussion with trainers.',
      },
      {
        time: '01:45 PM',
        title: 'Requeening Strategies',
        description: 'Introduction of a new queen — timing, acceptance rates, and best practices.',
        instructor: 'Master Apiarist James Quint',
      },
      {
        time: '02:30 PM',
        title: 'Seasonal Hive Preparation',
        description: 'Winterizing, spring build-up strategies, and foraging habitat improvements.',
        instructor: 'Master Apiarist James Quint',
      },
      {
        time: '03:00 PM',
        title: 'Debrief & Next Steps',
        description: 'Personalized action plans and resource sharing.',
        instructor: 'Master Apiarist James Quint',
      },
    ],
    materials: [
      { name: 'Advanced Hive Management Guide', type: 'PDF', url: '#' },
      { name: 'Varroa Treatment Protocol', type: 'PDF', url: '#' },
      { name: 'Colony Splitting Demo Video', type: 'Video', url: '#' },
      { name: 'Seasonal Calendar Template', type: 'Doc', url: '#' },
    ],
    galleryImages: [
      { src: recapB2_1Img, caption: 'Colony assessment in progress' },
      { src: recapB2_2Img, caption: 'Splitting techniques demo' },
      { src: recapB2_3Img, caption: 'Meadow Farms location' },
    ],
    galleryUrl: '#',
    certificateUrl: '#',
    formUrl: '#',
  },
  {
    id: 3,
    slug: 'pest-disease-management',
    title: 'Pest and Disease Management',
    date: 'February 10-11, 2026',
    time: '08:00 AM – 05:00 PM',
    location: 'DMMMSU-NARTDI, Bacnotan, La Union',
    status: 'Completed',
    seats: 0,
    level: 'Beginner',
    levelColor: 'from-green-400 to-emerald-500',
    image: beekeeping3Img,
    maxParticipants: 18,
    description: 'Learn how to identify, prevent, and manage common pests and diseases that affect honeybee colonies.',
    schedule: [
      {
        time: '01:00 PM',
        title: 'Intro to Honey Extraction',
        description: 'Equipment overview — uncapping knives, extractors, strainers, and storage vessels.',
        instructor: 'Chef-Apiarist Lena Marsh',
      },
      {
        time: '01:45 PM',
        title: 'Uncapping Live Frames',
        description: 'Participants practiced uncapping honeycomb using both hot and cold methods.',
        instructor: 'Chef-Apiarist Lena Marsh',
      },
      {
        time: '02:30 PM',
        title: 'Centrifugal Extraction Demo',
        description: 'Operating manual and electric extractors for maximum yield without damaging comb.',
        instructor: 'Chef-Apiarist Lena Marsh',
      },
      {
        time: '03:15 PM',
        title: 'Filtration & Moisture Testing',
        description: 'Using refractometers, strainers, and settling tanks to ensure food-safe honey.',
        instructor: 'Chef-Apiarist Lena Marsh',
      },
      {
        time: '04:00 PM',
        title: 'Bottling & Labeling',
        description: 'Participants bottled their extracted honey and designed custom labels.',
        instructor: 'Chef-Apiarist Lena Marsh',
      },
      {
        time: '04:45 PM',
        title: 'Honey Tasting & Wrap-Up',
        description: 'Taste-testing from different floral sources and closing remarks.',
        instructor: 'Chef-Apiarist Lena Marsh',
      },
    ],
    materials: [
      { name: 'Honey Extraction Process Guide', type: 'PDF', url: '#' },
      { name: 'Extraction Equipment List', type: 'Doc', url: '#' },
      { name: 'Bottling & Labeling Demo Video', type: 'Video', url: '#' },
    ],
    galleryImages: [
      { src: recapB3_2Img, caption: 'Apiary inspection protocol' },
      { src: recapB3_3Img, caption: 'Identifying common pests' },
      { src: recapB3_4Img, caption: 'Disease management lecture' },
      { src: recapB3_5Img, caption: 'Hands-on colony check' },
      { src: recapB3_6Img, caption: 'Mitigation strategies' },
      { src: recapB3_7Img, caption: 'Protective measures' },
      { src: recapB3_8Img, caption: 'Final assessment' },
    ],
    galleryUrl: '#',
    certificateUrl: '#',
    formUrl: '#',
  },
  {
    id: 4,
    slug: 'queen-rearing-masterclass',
    title: 'Queen Rearing Masterclass',
    date: 'June 10, 2026',
    time: '08:00 AM – 05:00 PM',
    location: 'Blue Ridge Farm, NC',
    status: 'Upcoming',
    seats: 8,
    level: 'Advanced',
    levelColor: 'from-amber-400 to-orange-500',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1600&auto=format&fit=crop&sat=-20',
    maxParticipants: 12,
    description: 'A comprehensive full-day masterclass on queen rearing — one of the most rewarding and technically demanding skills in apiculture. Learn to graft larvae, build mating nucs, evaluate laying patterns, and manage a breeding program. Suitable for beekeepers with at least 2 seasons of active hive management experience.',
    schedule: [
      { time: '08:00 AM', title: 'Introduction to Queen Biology', description: 'The queen\'s role, developmental stages, and genetic considerations for breeding.',
        instructor: 'Prof. Sarah Bloom' },
      { time: '09:00 AM', title: 'Grafting Techniques', description: 'Hands-on grafting of young larvae using Chinese grafting tools and JZ BZ cups.',
        instructor: 'Prof. Sarah Bloom' },
      { time: '10:30 AM', title: 'Building the Cell Starter', description: 'Preparing a queenless cell starter colony to nurse grafted larvae.',
        instructor: 'Prof. Sarah Bloom' },
      { time: '12:00 PM', title: 'Lunch Break', description: 'Farm lunch provided with a guided farm tour.' },
      { time: '01:00 PM', title: 'Mating Nuc Construction', description: 'Assembling and populating mini mating nucs for virgin queens.',
        instructor: 'Prof. Sarah Bloom' },
      { time: '02:30 PM', title: 'Queen Introduction Methods', description: 'Candy plug, push-in cage, and direct release — when to use each.',
        instructor: 'Prof. Sarah Bloom' },
      { time: '03:30 PM', title: 'Evaluating a New Queen', description: 'Laying pattern assessment, brood viability, and worker acceptance signals.',
        instructor: 'Prof. Sarah Bloom' },
      { time: '04:30 PM', title: 'Program Design & Wrap-Up', description: 'Building your own queen rearing calendar and closing discussion.',
        instructor: 'Prof. Sarah Bloom' },
    ],
    materials: [
      { name: 'Queen Rearing Workbook', type: 'PDF', url: '#' },
      { name: 'Grafting Technique Walkthrough', type: 'Video', url: '#' },
      { name: 'Mating Nuc Setup Slides', type: 'PPT', url: '#' },
      { name: 'Queen Evaluation Checklist', type: 'Doc', url: '#' },
    ],
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop', caption: 'Grafting larvae session' },
      { src: 'https://images.unsplash.com/photo-1587049352847-4d4b12405451?q=80&w=600&auto=format&fit=crop', caption: 'Mating nuc assembly' },
      { src: 'https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?q=80&w=600&auto=format&fit=crop', caption: 'Blue Ridge Farm apiary' },
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop&sat=15', caption: 'Group evaluation exercise' },
    ],
    galleryUrl: '#',
    certificateUrl: '#',
    formUrl: '#',
  },
  {
    id: 5,
    slug: 'beeswax-product-crafting',
    title: 'Beeswax & Product Crafting',
    date: 'July 5, 2026',
    time: '10:00 AM – 02:00 PM',
    location: 'Harvest Valley, WA',
    status: 'Upcoming',
    seats: 15,
    level: 'Beginner',
    levelColor: 'from-emerald-400 to-teal-500',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1600&auto=format&fit=crop&sat=10&hue=20',
    maxParticipants: 20,
    description: 'Transform raw beeswax into beautiful, useful products in this creative half-day workshop. Participants will render, filter, and craft beeswax candles, lip balm, wood polish, and food wrap. No beekeeping experience required — this is a perfect introductory workshop for hobbyists, makers, and anyone curious about natural bee products.',
    schedule: [
      { time: '10:00 AM', title: 'Welcome & Beeswax Overview', description: 'The origin of beeswax, its composition, and why it\'s so valuable.',
        instructor: 'Artisan Beekeeper Mia Torres' },
      { time: '10:30 AM', title: 'Rendering & Filtering Raw Wax', description: 'Melting, clarifying, and straining raw comb into clean, golden beeswax.',
        instructor: 'Artisan Beekeeper Mia Torres' },
      { time: '11:15 AM', title: 'Candle Making Station', description: 'Hand-pour and roll beeswax candles of multiple styles.',
        instructor: 'Artisan Beekeeper Mia Torres' },
      { time: '12:00 PM', title: 'Lip Balm & Skin Salve', description: 'Blend beeswax with botanical oils to create natural lip balms and healing salves.',
        instructor: 'Artisan Beekeeper Mia Torres' },
      { time: '12:45 PM', title: 'Food Wraps & Wood Polish', description: 'Practical beeswax applications for the home — zero-waste kitchen and furniture care.',
        instructor: 'Artisan Beekeeper Mia Torres' },
      { time: '01:30 PM', title: 'Product Showcase & Take-Home Pack', description: 'Display your creations, share recipes, and take home your workshop products.',
        instructor: 'Artisan Beekeeper Mia Torres' },
    ],
    materials: [
      { name: 'Beeswax Products Recipe Book', type: 'PDF', url: '#' },
      { name: 'Candle Making Guide Video', type: 'Video', url: '#' },
      { name: 'Ingredient Sourcing List', type: 'Doc', url: '#' },
    ],
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop', caption: 'Beeswax rendering station' },
      { src: 'https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?q=80&w=600&auto=format&fit=crop', caption: 'Candle pouring session' },
      { src: 'https://images.unsplash.com/photo-1587049352847-4d4b12405451?q=80&w=600&auto=format&fit=crop', caption: 'Finished product showcase' },
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop&sat=5', caption: 'Harvest Valley workshop' },
    ],
    galleryUrl: '#',
    certificateUrl: '#',
    formUrl: '#',
  },
  {
    id: 6,
    slug: 'integrated-pest-management',
    title: 'Integrated Pest Management',
    date: 'February 20, 2026',
    time: '09:00 AM – 01:00 PM',
    location: 'Online – Zoom',
    status: 'Completed',
    seats: 0,
    level: 'Intermediate',
    levelColor: 'from-violet-400 to-purple-500',
    image: 'https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?q=80&w=1600&auto=format&fit=crop&sat=10',
    maxParticipants: 30,
    description: 'This 4-hour online workshop covered the full spectrum of integrated pest management (IPM) for honeybee colonies. Participants learned to identify and manage the most common threats — from Varroa destructor and small hive beetles to nosema and American foulbrood — using a combination of biological, mechanical, and minimal-chemical methods. Now complete — see below for your certificate and materials.',
    schedule: [
      { time: '09:00 AM', title: 'IPM Principles Overview', description: 'What is IPM, why it matters for bee health, and how it reduces chemical dependency.',
        instructor: 'Dr. Marco Reyes' },
      { time: '09:40 AM', title: 'Varroa Monitoring & Treatment', description: 'Alcohol wash, sugar roll, sticky board counts, and threshold-based treatment calendars.',
        instructor: 'Dr. Marco Reyes' },
      { time: '10:30 AM', title: 'Small Hive Beetle & Wax Moth', description: 'Prevention, traps, and cultural controls for secondary colony pests.',
        instructor: 'Dr. Marco Reyes' },
      { time: '11:15 AM', title: 'Disease Recognition: Foulbroods & Nosema', description: 'Visual identification of AFB, EFB, and nosema — and mandatory reporting obligations.',
        instructor: 'Dr. Marco Reyes' },
      { time: '12:00 PM', title: 'Biological & Mechanical Controls', description: 'Drone comb removal, brood breaks, and screened bottom boards in practice.' },
      { time: '12:40 PM', title: 'Q&A & Case Studies', description: 'Live Q&A with case study walkthroughs from participant hive reports.',
        instructor: 'Dr. Marco Reyes' },
    ],
    materials: [
      { name: 'IPM Reference Manual', type: 'PDF', url: '#' },
      { name: 'Varroa Monitoring Sheet', type: 'Doc', url: '#' },
      { name: 'Disease Identification Guide', type: 'PDF', url: '#' },
      { name: 'Session Recording', type: 'Video', url: '#' },
    ],
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?q=80&w=600&auto=format&fit=crop', caption: 'Zoom session overview' },
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop', caption: 'Varroa monitoring demo' },
      { src: 'https://images.unsplash.com/photo-1587049352847-4d4b12405451?q=80&w=600&auto=format&fit=crop', caption: 'Case study discussion' },
      { src: 'https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?q=80&w=600&auto=format&fit=crop&sat=5', caption: 'Online Q&A panel' },
    ],
    galleryUrl: '#',
    certificateUrl: '#',
    formUrl: '#',
  },
];

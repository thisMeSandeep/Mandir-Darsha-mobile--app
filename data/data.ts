import temple1 from '../assets/images/temple1.jpg';
import temple10 from '../assets/images/temple10.jpg';
import temple2 from '../assets/images/temple2.jpg';
import temple3 from '../assets/images/temple3.jpg';
import temple4 from '../assets/images/temple4.jpg';
import temple5 from '../assets/images/temple5.jpg';
import temple6 from '../assets/images/temple6.webp';
import temple7 from '../assets/images/temple7.jpg';
import temple8 from '../assets/images/temple8.webp';
import temple9 from '../assets/images/temple9.jpg';

export interface TempleData {
  id: number;
  name: string;
  image: any;
  subtitle: string;
  pujaName: string;
  date: string;
  devotees: string;
  location: string;
}

export const templeData = [
  {
    id: 1,
    name: "Somnath Temple, Gujarat",
    image: temple1,
    subtitle: "Special Puja for Peace and Prosperity",
    pujaName: "Maha Rudrabhishek at Somnath Jyotirlinga",
    date: "Tue - Nov 11, 2025",
    devotees: "1.2k+",
    location: "Gujarat",
  },
  {
    id: 2,
    name: "Tirupati Balaji Temple, Andhra Pradesh",
    image: temple2,
    subtitle: "Receive the Blessings of Lord Venkateswara",
    pujaName: "Tirupati Balaji Archana Seva",
    date: "Wed - Nov 12, 2025",
    devotees: "2.1k+",
    location: "Andhra Pradesh",
  },
  {
    id: 3,
    name: "Kashi Vishwanath Temple, Varanasi",
    image: temple3,
    subtitle: "Puja for Spiritual Upliftment",
    pujaName: "Rudra Abhishek with Ganga Jal",
    date: "Thu - Nov 13, 2025",
    devotees: "3.8k+",
    location: "Varanasi",
  },
  {
    id: 4,
    name: "Vaishno Devi Temple, Jammu",
    image: temple4,
    subtitle: "Seek Blessings from Mata Rani",
    pujaName: "Mata Vaishno Devi Darshan",
    date: "Fri - Nov 14, 2025",
    devotees: "2.5k+",
    location: "Jammu",
  },
  {
    id: 5,
    name: "Shirdi Sai Baba Mandir, Maharashtra",
    image: temple5,
    subtitle: "Peace and Positivity in Life",
    pujaName: "Sai Baba Daily Aarti and Puja",
    date: "Sat - Nov 15, 2025",
    devotees: "4.2k+",
    location: "Maharashtra",
  },
  {
    id: 6,
    name: "Dakshineshwar Kali Temple, Kolkata",
    image: temple6,
    subtitle: "Protection and Power from Maa Kali",
    pujaName: "Maa Kali Maha Puja",
    date: "Sun - Nov 16, 2025",
    devotees: "1.8k+",
    location: "Kolkata",
  },
  {
    id: 7,
    name: "Golden Temple, Amritsar",
    image: temple7,
    subtitle: "Divine Peace and Harmony",
    pujaName: "Darshan and Langar Seva",
    date: "Mon - Nov 17, 2025",
    devotees: "5.6k+",
    location: "Amritsar",
  },
  {
    id: 8,
    name: "Meenakshi Temple, Madurai",
    image: temple8,
    subtitle: "Blessings of Goddess Meenakshi",
    pujaName: "Meenakshi Abhishekam",
    date: "Tue - Nov 18, 2025",
    devotees: "2.9k+",
    location: "Madurai",
  },
  {
    id: 9,
    name: "Jagannath Temple, Puri",
    image: temple9,
    subtitle: "Sacred Darshan of Lord Jagannath",
    pujaName: "Jagannath Aarti and Prasadam",
    date: "Wed - Nov 19, 2025",
    devotees: "3.3k+",
    location: "Puri",
  },
  {
    id: 10,
    name: "Badrinath Temple, Uttarakhand",
    image: temple10,
    subtitle: "Himalayan Divine Experience",
    pujaName: "Badrinath Abhishek Puja",
    date: "Thu - Nov 20, 2025",
    devotees: "1.5k+",
    location: "Uttarakhand",
  },
];

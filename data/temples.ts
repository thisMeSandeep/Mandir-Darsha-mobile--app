import temple1 from "../assets/images/temple1.jpg"
import temple2 from "../assets/images/temple2.jpg"
import temple3 from "../assets/images/temple3.jpg"
import temple4 from "../assets/images/temple4.jpg"
import temple5 from "../assets/images/temple5.jpg"
import temple6 from "../assets/images/temple6.webp"


export const filters = ['All', 'North India', 'South India', 'East India', 'West India'];

export const temples = [
  {
    id: 1,
    name: 'Somnath Temple',
    location: 'Gujarat',
    region: 'West India',
    deity: 'Lord Shiva',
    image: temple1,
    rating: 4.8,
    distance: '1200 km',
    timings: '6:00 AM - 9:00 PM',
    description: 'First among the twelve Jyotirlinga shrines',
  },
  {
    id: 2,
    name: 'Tirupati Balaji Temple',
    location: 'Andhra Pradesh',
    region: 'South India',
    deity: 'Lord Venkateswara',
    image: temple2,
    rating: 4.9,
    distance: '850 km',
    timings: '2:30 AM - 11:30 PM',
    description: 'Most visited temple in the world',
  },
  {
    id: 3,
    name: 'Golden Temple',
    location: 'Amritsar, Punjab',
    region: 'North India',
    deity: 'Guru Granth Sahib',
    image: temple3,
    rating: 5.0,
    distance: '450 km',
    timings: 'Open 24 Hours',
    description: 'Holiest Gurdwara of Sikhism',
  },
  {
    id: 4,
    name: 'Jagannath Temple',
    location: 'Puri, Odisha',
    region: 'East India',
    deity: 'Lord Jagannath',
    image: temple4,
    rating: 4.7,
    distance: '1800 km',
    timings: '5:00 AM - 10:00 PM',
    description: 'Famous for Rath Yatra festival',
  },
  {
    id: 5,
    name: 'Meenakshi Temple',
    location: 'Madurai, Tamil Nadu',
    region: 'South India',
    deity: 'Goddess Meenakshi',
    image: temple5,
    rating: 4.9,
    distance: '950 km',
    timings: '5:00 AM - 12:30 PM, 4:00 PM - 9:30 PM',
    description: 'Historic Hindu temple with stunning architecture',
  },
  {
    id: 6,
    name: 'Vaishno Devi Temple',
    location: 'Katra, Jammu',
    region: 'North India',
    deity: 'Goddess Vaishno Devi',
    image: temple6,
    rating: 4.8,
    distance: '650 km',
    timings: 'Open 24 Hours',
    description: 'One of the holiest Hindu temples',
  },
];
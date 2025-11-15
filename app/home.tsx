import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

import FeaturedTemples from '@/components/FeaturedTemples';

const upcomingPujas = [
  {
    id: 1,
    name: 'Maha Rudrabhishek',
    temple: 'Somnath Temple',
    date: 'Nov 11, 2025',
    time: '6:00 AM',
    status: 'Confirmed',
  },
  {
    id: 2,
    name: 'Tirupati Balaji Archana',
    temple: 'Tirupati Temple',
    date: 'Nov 15, 2025',
    time: '7:30 AM',
    status: 'Pending',
  },
];

const categories = [
  { id: 1, name: 'All Temples', icon: 'business', color: '#FF9933' },
  { id: 2, name: 'Shiv', icon: 'moon', color: '#9C27B0' },
  { id: 3, name: 'Vishnu', icon: 'sunny', color: '#2196F3' },
  { id: 4, name: 'Devi', icon: 'flower', color: '#E91E63' },
  { id: 5, name: 'Ganesh', icon: 'leaf', color: '#4CAF50' },
];

const quickActions = [
  { id: 1, title: 'Book Puja', icon: 'calendar', color: '#FF9933' },
  { id: 2, title: 'Live Darshan', icon: 'videocam', color: '#E91E63' },
  { id: 3, title: 'Donate', icon: 'heart', color: '#4CAF50' },
  { id: 4, title: 'Order Prasad', icon: 'gift', color: '#FF5722' },
];



const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');


  return (
    <ScrollView className="flex-1 bg-gray-50">


      {/* Header */}
      <View className="bg-[#FF9933] pt-12 pb-6 px-6 rounded-b-3xl">

        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-white/80 text-sm">Namaste</Text>
            <Text className="text-white text-2xl font-bold">Sandeep Singh Nayal</Text>
          </View>
          <TouchableOpacity className="bg-white/20 p-2 rounded-full">
            <Ionicons name="notifications-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white rounded-full px-4 py-3">
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            placeholder="Search temples, pujas..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-3 text-gray-800 outline-none"
            placeholderTextColor="#999"
          />
        </View>
      </View>
      {/* header ends here */}


      {/* Quick Actions */}
      <View className="px-6 py-6">
        <View className="flex-row justify-between">
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              className="items-center"
              activeOpacity={0.7}
            >
              <View
                className="w-16 h-16 rounded-2xl items-center justify-center mb-2"
                style={{ backgroundColor: `${action.color}15` }}
              >
                <Ionicons name={action.icon as any} size={28} color={action.color} />
              </View>
              <Text className="text-gray-700 text-xs font-medium text-center">
                {action.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      {/* Quick action ends here */}



      {/* Upcoming Pujas */}
      <View className="px-6 mb-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-gray-800 text-lg font-bold">Upcoming Pujas</Text>
          <TouchableOpacity>
            <Text className="text-[#FF9933] font-semibold">See All</Text>
          </TouchableOpacity>
        </View>

        {upcomingPujas.map((puja) => (
          <TouchableOpacity
            key={puja.id}
            className="bg-white rounded-xl p-4 mb-3 "
            activeOpacity={0.7}
          >
            <View className="flex-row justify-between items-start mb-2">
              <View className="flex-1">
                <Text className="text-gray-800 text-base font-bold mb-1">
                  {puja.name}
                </Text>
                <Text className="text-gray-600 text-sm mb-2">{puja.temple}</Text>
              </View>
              <View
                className={`px-3 py-1 rounded-full ${puja.status === 'Confirmed' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}
              >
                <Text
                  className={`text-xs font-semibold ${puja.status === 'Confirmed' ? 'text-green-600' : 'text-yellow-600'
                    }`}
                >
                  {puja.status}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <Ionicons name="calendar-outline" size={16} color="#666" />
              <Text className="text-gray-600 text-sm ml-2">{puja.date}</Text>
              <Ionicons name="time-outline" size={16} color="#666" className="ml-4" />
              <Text className="text-gray-600 text-sm ml-2">{puja.time}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      {/* Upcoming pujas ends here */}


      {/* Categories */}
      <View className="px-6 mb-6">
        <Text className="text-gray-800 text-lg font-bold mb-4">Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              className="mr-3 items-center"
              activeOpacity={0.7}
            >
              <View
                className="w-20 h-20 rounded-2xl items-center justify-center mb-2"
                style={{ backgroundColor: `${category.color}15` }}
              >
                <Ionicons name={category.icon as any} size={32} color={category.color} />
              </View>
              <Text className="text-gray-700 text-xs font-medium text-center">
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      {/* Categories ends here */}


      {/* Featured Temples */}
      <FeaturedTemples />

    </ScrollView>
  );
};

export default Home;
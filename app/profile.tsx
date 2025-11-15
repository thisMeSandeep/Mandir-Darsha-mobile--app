import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import myPic from "../assets/images/mypic.jpg";

const stats = [
  { label: 'Pujas Booked', value: '12' },
  { label: 'Completed', value: '8' },
  { label: 'Upcoming', value: '4' },
];

const menuItems = [
  { icon: 'calendar-outline', label: 'My Bookings', color: '#FF9933' },
  { icon: 'heart-outline', label: 'Favorites', color: '#E91E63' },
  { icon: 'wallet-outline', label: 'Wallet', color: '#4CAF50' },
  { icon: 'notifications-outline', label: 'Notifications', color: '#2196F3' },
  { icon: 'settings-outline', label: 'Settings', color: '#9C27B0' },
  { icon: 'help-circle-outline', label: 'Help & Support', color: '#FF5722' },
];

const Profile = () => {
  return (
    <ScrollView className="flex-1">

      {/* Header Section */}
      <View className="bg-[#FF9933] pt-12 pb-8 px-6 rounded-b-3xl">

        {/* Profile Image */}
        <View className="items-center mb-4">
          <Image
            source={myPic}
            style={{
              width: 110,
              height: 110,
              borderRadius: 100,
              borderWidth: 4,
              borderColor: "white",
            }}
            contentFit="cover"
          />

          {/* Edit Button */}
          <TouchableOpacity className="absolute bottom-0 right-32 bg-white rounded-full p-2">
            <Ionicons name="camera" size={20} color="#FF9933" />
          </TouchableOpacity>
        </View>

        {/* Name & Email */}
        <Text className="text-white text-2xl font-bold text-center mb-1">
          Sandeep Singh Nayal
        </Text>
        <Text className="text-white/80 text-sm text-center mb-4">
          sandeepnayal50@gmail.com
        </Text>

        {/* Stats */}
        <View className="flex-row justify-around bg-white/20 rounded-2xl py-4 px-2">
          {stats.map((stat, index) => (
            <View key={index} className="items-center flex-1">
              <Text className="text-white text-2xl font-bold">{stat.value}</Text>
              <Text className="text-white/90 text-xs mt-1">{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Menu Items */}
      <View className="px-6 py-6">
        <Text className="text-gray-700 text-lg font-semibold mb-4">
          Quick Actions
        </Text>

        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="flex-row items-center bg-white p-4 rounded-xl mb-3 active:opacity-70"
            style={{ elevation: 0 }} 
          >
            <View
              className="w-12 h-12 rounded-full items-center justify-center"
              style={{ backgroundColor: `${item.color}15` }}
            >
              <Ionicons name={item.icon as any} size={24} color={item.color} />
            </View>

            <Text className="flex-1 ml-4 text-gray-800 font-medium text-base">
              {item.label}
            </Text>

            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout Button */}
      <View className="px-6 pb-8">
        <TouchableOpacity className="bg-red-50 border border-red-200 py-4 rounded-xl flex-row items-center justify-center active:opacity-70">
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
          <Text className="text-red-500 font-semibold text-base ml-2">
            Logout
          </Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
};

export default Profile;

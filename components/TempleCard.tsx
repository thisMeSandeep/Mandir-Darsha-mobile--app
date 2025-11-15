import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { memo } from 'react';
import { Text, View } from 'react-native';

export interface TempleCardProps {
  id: number;
  name: string;
  location: string;
  region: string;
  deity: string;
  image: any;
  rating: number;
  distance: string;
  timings: string;
  description: string;
}

const TempleCard = ({
  name,
  location,
  deity,
  image,
  rating,
  distance,
  timings,
  description,
}: TempleCardProps) => {
  return (
    <View className="bg-white rounded-2xl mb-4 overflow-hidden shadow-md">
      {/* Image */}
      <Image
        source={image}
        style={{ width: '100%', height: 190 }}
        contentFit="cover"
      />

      {/* Content */}
      <View className="p-4">
        {/* Title & rating */}
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-1">
            <Text className="text-gray-800 text-lg font-bold mb-1" numberOfLines={1}>
              {name}
            </Text>
            <View className="flex-row items-center mb-2">
              <Ionicons name="location" size={16} color="#FF9933" />
              <Text className="text-gray-600 text-sm ml-1" numberOfLines={1}>
                {location}
              </Text>
            </View>
          </View>
          <View className="flex-row items-center bg-amber-50 px-3 py-1.5 rounded-full">
            <Ionicons name="star" size={16} color="#FFC107" />
            <Text className="text-gray-800 text-sm font-bold ml-1">
              {rating.toFixed(1)}
            </Text>
          </View>
        </View>

        {/* Deity */}
        <View className="flex-row items-center mb-3">
          <View className="bg-orange-50 px-3 py-1.5 rounded-full">
            <Text className="text-[#FF9933] text-xs font-semibold" numberOfLines={1}>
              {deity}
            </Text>
          </View>
        </View>

        {/* Description */}
        <Text className="text-gray-600 text-sm mb-3" numberOfLines={2}>
          {description}
        </Text>

        {/* Info Row */}
        <View className="flex-row items-center mb-4 pb-4 border-b border-gray-100">
          <View className="flex-row items-center flex-1 pr-3">
            <Ionicons name="time-outline" size={16} color="#666" />
            <Text className="text-gray-600 text-xs ml-1" numberOfLines={1}>
              {timings}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="navigate-outline" size={16} color="#666" />
            <Text className="text-gray-600 text-xs ml-1" numberOfLines={1}>
              {distance}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-3">
          <View className="flex-1 bg-[#FF9933] py-3 rounded-xl flex-row items-center justify-center">
            <Ionicons name="calendar-outline" size={18} color="white" />
            <Text className="text-white font-semibold ml-2">Book Puja</Text>
          </View>
          <View className="flex-1 bg-gray-100 py-3 rounded-xl flex-row items-center justify-center">
            <Ionicons name="information-circle-outline" size={18} color="#FF9933" />
            <Text className="text-[#FF9933] font-semibold ml-2">Details</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default memo(TempleCard);

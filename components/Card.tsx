import { TempleData } from '@/data/data';
import { Ionicons } from '@expo/vector-icons';
import React, { memo } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const Card = ({
    name,
    image,
    subtitle,
    pujaName,
    date,
    devotees,
    location
}: TempleData) => {
    return (
        <View className="bg-white rounded-xl overflow-hidden mb-4 shadow-lg">
            {/* Image */}
            <Image source={image} className="w-full h-48" resizeMode="cover" />

            {/* Content */}
            <View className="p-4">
                {/* Temple Name */}
                <Text className="text-base font-bold text-[#FF9933] mb-1">
                    {name}
                </Text>

                {/* Subtitle */}
                <Text className="text-[13px] text-gray-600 mb-2">
                    {subtitle}
                </Text>

                {/* Puja Name */}
                <Text className="text-[15px] font-semibold text-gray-800 mb-3">
                    {pujaName}
                </Text>

                {/* Footer */}
                <View className="flex-row justify-between items-end">
                    {/* Date and Devotees */}
                    <View className="flex-1">
                        <Text className="text-xs text-gray-400 mb-1">
                            {date}
                        </Text>
                        <View className="flex-row items-center gap-1 mb-1">
                            <Ionicons name="people-outline" size={14} color="#666" />
                            <Text className="text-xs text-gray-600">
                                {devotees} Devotees
                            </Text>
                        </View>
                        <View className="flex-row items-center gap-1">
                            <Ionicons name="location-outline" size={14} color="#666" />
                            <Text className="text-xs text-gray-600">
                                {location}
                            </Text>
                        </View>
                    </View>

                    {/* Book Button */}
                    <TouchableOpacity
                        className="bg-[#FF9933] px-6 py-2.5 rounded-full active:opacity-80"
                    >
                        <Text className="text-white text-sm font-semibold">
                            Book
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default memo(Card);
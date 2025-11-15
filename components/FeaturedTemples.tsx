import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import temple1 from "../assets/images/temple1.jpg";
import temple2 from "../assets/images/temple2.jpg";
import temple3 from "../assets/images/temple3.jpg";
import temple4 from "../assets/images/temple4.jpg";


const featuredTemples = [
    {
        id: 1,
        name: 'Golden Temple',
        location: 'Amritsar',
        image: temple1,
        rating: 4.9,
    },
    {
        id: 2,
        name: 'Meenakshi Temple',
        location: 'Madurai',
        image: temple2,
        rating: 4.8,
    },
    {
        id: 3,
        name: 'Tirupati Temple',
        location: 'Tirupati',
        image: temple3,
        rating: 4.7,
    },
    {
        id: 4,
        name: 'Jagannath Temple',
        location: 'Puri',
        image: temple4,
        rating: 4.8,
    },
];

const FeaturedTemples = () => {
    return (
        <View className="px-6 pb-6">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-gray-800 text-lg font-bold">Featured Temples</Text>
                <TouchableOpacity>
                    <Text className="text-[#FF9933] font-semibold">See All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {featuredTemples.map((temple) => (
                    <TouchableOpacity
                        key={temple.id}
                        className="mr-4 w-64"
                        activeOpacity={0.7}
                    >
                        <View className=" rounded-2xl overflow-hidden ">
                            <Image
                                source={temple.image}
                                style={{
                                    width: "100%",
                                    height: 160,
                                }}
                                contentFit="cover"
                            />

                            {/* Card Content */}
                            <View className="p-4">
                                <Text className="text-gray-800 text-base font-bold mb-1">
                                    {temple.name}
                                </Text>

                                <View className="flex-row justify-between items-center">
                                    {/* Location */}
                                    <View className="flex-row items-center">
                                        <Ionicons name="location" size={16} color="#FF9933" />
                                        <Text className="text-gray-600 text-sm ml-1">
                                            {temple.location}
                                        </Text>
                                    </View>

                                    {/* Rating */}
                                    <View className="flex-row items-center">
                                        <Ionicons name="star" size={16} color="#FFC107" />
                                        <Text className="text-gray-800 text-sm font-semibold ml-1">
                                            {temple.rating}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>

    )
}

export default FeaturedTemples
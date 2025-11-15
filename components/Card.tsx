import { TempleData } from "@/data/data";
import React, { memo } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";

const Card = ({
    name,
    image,
    subtitle,
    pujaName,
    date,
    devotees,
}: TempleData) => {
    return (
        <View className="bg-white rounded-2xl overflow-hidden shadow-lg mx-2 mb-4">

            {/* Image */}
            <View className="w-full h-56 bg-gray-200 overflow-hidden rounded-t-2xl">
                <Image
                    source={image}
                    style={{ width: "100%", height: "100%" }}
                    contentFit="cover"
                    contentPosition="top"
                />
            </View>

            {/* Content */}
            <View className="p-4">
                <Text className="text-sm font-bold text-[#FF9933] mb-1">
                    {name}
                </Text>

                <Text className="text-xs text-gray-500 mb-2">
                    {subtitle}
                </Text>

                <Text className="text-sm font-semibold text-gray-900 mb-3">
                    {pujaName}
                </Text>

                <Text className="text-xs text-gray-400 mb-3">
                    {date}
                </Text>

                {/* Footer */}
                <View className="flex-row justify-between items-center">
                    <Text className="text-xs text-gray-500">
                        {devotees}+ Devotees
                    </Text>

                    <TouchableOpacity className="bg-[#FF9933] px-5 py-2 rounded-lg active:opacity-80">
                        <Text className="text-white text-xs font-bold">Book</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

export default memo(Card);

import React from 'react';
import { FlatList, Text, useWindowDimensions, View } from 'react-native';
import Card from '../components/Card';
import { templeData } from '../data/data';

const SPACING = 16;

export default function Explore() {
  const { width } = useWindowDimensions();

  // Determine columns by breakpoints
  const numColumns = width >= 1200 ? 3 : width >= 800 ? 2 : 1;

  const CARD_MAX_WIDTH = 340;
  const tentativeWidth = (width - SPACING * (numColumns + 1)) / numColumns;
  const cardWidth = Math.min(CARD_MAX_WIDTH, tentativeWidth);


  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={templeData}
        key={`columns-${numColumns}`}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={{ width: cardWidth, padding: SPACING / 2 }}>
            <Card {...item} />
          </View>
        )}
        numColumns={numColumns}
        // header
        ListHeaderComponent={() => (
          <View className="w-full">
            <Text className="text-3xl font-bold text-gray-900 px-2 pt-8">Explore Temples</Text>
            <Text className="text-base text-gray-600 px-2 mt-2 mb-4">Discover sacred places and plan your next darshan experience.</Text>
          </View>
        )}
        contentContainerStyle={{
          paddingHorizontal: SPACING / 2,
          paddingTop: 12,
          paddingBottom: 24,
          alignItems: 'center'
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
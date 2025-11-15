import React from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import Card from '../components/Card';
import { templeData } from '../data/data';

const SPACING = 16;

export default function Explore() {
  const { width } = useWindowDimensions();

  const numColumns = width >= 1024 ? 3 : width >= 768 ? 2 : 1;
  const totalSpacing = SPACING * (numColumns + 1);
  const itemWidth = (width - totalSpacing) / numColumns;

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={templeData}
        key={`columns-${numColumns}`}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={{ width: itemWidth, padding: SPACING / 2 }}>
            <Card {...item} />
          </View>
        )}
        numColumns={numColumns}
        contentContainerStyle={{
          paddingHorizontal: SPACING / 2,
          paddingTop: 12,
          paddingBottom: 24,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
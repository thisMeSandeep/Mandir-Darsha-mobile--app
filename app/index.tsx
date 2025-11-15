import React from 'react';
import { FlatList, View } from 'react-native';
import Card from '../components/Card';
import { templeData } from '../data/data';

export default function Explore() {
  return (
    <View className="flex-1">
      <FlatList
        data={templeData}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Card {...item} />}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 12,
          paddingBottom: 24,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
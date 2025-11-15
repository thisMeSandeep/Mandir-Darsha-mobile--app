import TempleCard from '@/components/TempleCard';
import { filters, temples } from '@/data/temples';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Temple = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemples = temples.filter((temple) => {
    const matchesFilter = selectedFilter === 'All' || temple.region === selectedFilter;
    const matchesSearch =
      temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <View className="flex-1 bg-gray-50">

      {/* Header */}
      <View className="bg-[#FF9933] pt-12 pb-6 px-6">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-2xl font-bold">Temples</Text>
          <TouchableOpacity className="bg-white/20 p-2 rounded-full">
            <Ionicons name="options-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white rounded-full px-4 py-3">
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            placeholder="Search temples..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-3 text-gray-800"
            placeholderTextColor="#999"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filters */}
      <View className="px-6 py-4 bg-white">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              className={`mr-3 px-5 py-2.5 rounded-full ${selectedFilter === filter ? 'bg-[#FF9933]' : 'bg-gray-100'
                }`}
              activeOpacity={0.7}
            >
              <Text
                className={`font-semibold ${selectedFilter === filter ? 'text-white' : 'text-gray-600'
                  }`}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Temple list */}
      <ScrollView className="flex-1 px-6 py-4 mb-5">
        <Text className="text-gray-700 text-sm font-medium mb-4">
          {filteredTemples.length} Temples Found
        </Text>

        {filteredTemples.map((temple) => (
          <TempleCard
            key={temple.id}
            {...temple}
          />
        ))}
      </ScrollView>

    </View>
  );
};

export default Temple;

import { View, Text, FlatList, Image, TouchableOpacity, Dimensions } from "react-native";
import React, { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "@/services/storage";
import { icons } from "@/constants/icons";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 40;

const Saved = () => {
  const [favorites, setFavorites] = useState<any[]>([]);

  const loadFavorites = async () => {
    const data = await getFavorites();
    setFavorites(data);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (movieId: number) => {
    await removeFavorite(movieId);
    loadFavorites();
  };

  if (favorites.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-primary">
        <Text className="text-white text-lg font-semibold">No saved movies yet.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={favorites}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 16, paddingBottom: 50 }}
      className="bg-primary"
      renderItem={({ item }) => (
        <View className="mb-6 relative bg-dark-700 rounded-lg overflow-hidden shadow-lg">
          {/* Poster */}
          <Image
            source={{
              uri: item.poster_path
                ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                : "https://via.placeholder.com/600x400/1a1a1a/ffffff.png",
            }}
            style={{ width: CARD_WIDTH, height: 220 }}
            resizeMode="cover"
          />

          {/* Remove button */}
          <TouchableOpacity
            className="absolute top-3 right-3 z-10 bg-black rounded-full p-2 shadow"
            onPress={() => handleRemove(item.id)}
          >
            <Image source={icons.close} className="w-5 h-5"/>
          </TouchableOpacity>

          {/* Title & Description */}
          <View className="p-3 bg-dark-800">
            <Text className="text-white text-lg font-bold mb-1" numberOfLines={1}>
              {item.title}
            </Text>
            <Text className="text-gray-400 text-sm" numberOfLines={3}>
              {item.overview || "No description available."}
            </Text>
          </View>
        </View>
      )}
    />
  );
};

export default Saved;

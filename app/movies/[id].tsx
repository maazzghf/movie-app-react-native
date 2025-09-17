// app/movie/[id].tsx
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
import { fetchMovieDetails } from "@/services/api";

export default function MovieDetails() {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovie = async () => {
      try {
        const data = await fetchMovieDetails(id as string);
        setMovie(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    getMovie();
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white">Movie not found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-black p-4">
      {/* Poster */}
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        className="w-full h-96 rounded-xl"
        resizeMode="cover"
      />

      {/* Title */}
      <Text className="text-2xl text-white font-bold mt-4">{movie.title}</Text>
      <Text className="text-gray-400 mt-1">{movie.release_date}</Text>

      {/* Overview */}
      <Text className="text-white mt-4 leading-6">{movie.overview}</Text>

      {/* Cast */}
      <Text className="text-xl text-white font-bold mt-6 mb-2">Cast</Text>
      <FlatList
        data={movie.credits.cast}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="mr-4 w-28 items-center">
            <Image
              source={{
                uri: item.profile_path
                  ? `https://image.tmdb.org/t/p/w300${item.profile_path}`
                  : "https://via.placeholder.com/150x225?text=No+Image",
              }}
              className="w-24 h-32 rounded-lg"
            />
            <Text numberOfLines={1} className="text-white text-xs mt-1">
              {item.name}
            </Text>
            <Text numberOfLines={1} className="text-gray-400 text-[10px]">
              {item.character}
            </Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

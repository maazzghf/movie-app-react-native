import { Text, View,  Image, ScrollView, ActivityIndicator, FlatList} from "react-native";
import { Link, useRouter } from "expo-router";
import '../global.css';
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar  from "@/components/searchBar";
import useFetch from "@/services/useFetch";
import { fetchPMovies, fetchTrendingMovies } from "@/services/api";
import MovieCard from "@/components/movieCard";

export default function Index() {
  const router = useRouter();

  // Fetch Latest Movies
  const {data: movies, loading: moviesLoading, error: moviesError} = useFetch(() => fetchPMovies({ query: '' }));

  // Fetch Trending Movies
  const {data: trending, loading: trendingLoading, error: trendingError} = useFetch(() => fetchTrendingMovies());


  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute z-0 w-full" />

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 10, minHeight: "100%" }}
      >
        <Image source={icons.logo} className="w-12 h-12 mt-20 mb-5 mx-auto"/>

        {/* SearchBar */}
        <SearchBar 
          onPress={() => router.push('/search')}
          placeholder="Search for a movie" 
        />

        {/* Trending Movies */}
        <View className="mt-8">
          <Text className="text-lg text-white font-bold mb-3">🔥 Trending Movies</Text>

          {trendingLoading ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : trendingError ? (
            <Text className="text-red-500 text-center">{trendingError?.message}</Text>
          ) : (
            <FlatList
              data={trending}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard {...item} />}
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={{ width: 15 }} />}
              contentContainerStyle={{ paddingHorizontal: 5 }}
            />
          )}
        </View>

        {/* Latest Movies */}
        <View className="mt-8">
          <Text className="text-lg text-white font-bold mb-3">🎬 Latest Movies</Text>

          {moviesLoading ? (
            <ActivityIndicator size="large" color="#0000ff" className="mt-10 self-center"/>
          ) : moviesError ? (
            <Text className="text-red-500 text-center mt-10">{moviesError?.message}</Text>
          ) : (
            <FlatList
              data={movies}
              keyExtractor={(item) => item.id.toString()}
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: "flex-start",
                gap: 20,
                marginBottom: 10,
                paddingRight: 5,
              }}
              renderItem={({ item }) => <MovieCard {...item} />}
              className="mt-2 pb-32"
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

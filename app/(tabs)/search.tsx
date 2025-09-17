import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from '@/constants/images'
import { fetchPMovies } from "@/services/api";
import MovieCard from "@/components/movieCard";
import useFetch from '@/services/useFetch';
import { icons } from '@/constants/icons';
import SearchBar  from "@/components/searchBar";

const search = () => {

  const [searchQuery, setSearchQuery] = useState('');

  const {data: movies, loading, error, refetch: loadMovies, reset} = useFetch(() => fetchPMovies({
    query: searchQuery
  }), false);



  useEffect(() => {
  const timeoutId = setTimeout(async () => {
    if (searchQuery.trim()) {
      await loadMovies();
    } else {
      reset(); // clears movies, loading, error
    }
  }, 500);

  return () => clearTimeout(timeoutId); // Cleanup on unmount or when searchQuery changes
}, [searchQuery]);


  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg} className="flex-1 absolute w-full z-0" resizeMode='cover' />

      <FlatList
          data={movies}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{
                justifyContent: "center",
                gap: 16,
                marginVertical: 16,
            }}
          contentContainerStyle={{paddingBottom: 100}}
          renderItem={({ item }) => <MovieCard {...item} />}
          className="px-5"
          ListHeaderComponent={
            <>
              <View className='w-full flex-row justify-center mt-20'>
                <Image source={icons.logo} className='w-12 h-10'/>
              </View>
              <View className='my-5'>
                <SearchBar 
                  placeholder='Search Movies...'
                  value={searchQuery}
                  onChangeText={(text: string) => setSearchQuery(text)}
                />
              </View>

              {loading && (
                <ActivityIndicator size="large" color="#0000ff" className='my-3'/>
              )}

              {error && (
                <Text className='text-red-500 px-5 my-3'>
                    Error: {error.message}
                </Text>
              )}


              {!loading && !error && searchQuery.trim() && movies ?.length > 0 && (
                <Text className='text-xl text-white font-bold'>
                  Search Result for{' '}
                  <Text className='text-green-600'>{searchQuery}</Text>
                </Text>
                
              )}
            </>
          }

          ListEmptyComponent={
            !loading && !error ? (
              <View className='mt-10 px-5'>
                <Text className='text-center text-white'>{searchQuery.trim() ? 'No results found' : 'Please enter a search term'}</Text>
              </View>
            ) : null
          }
      />
    </View>
  )
}

export default search
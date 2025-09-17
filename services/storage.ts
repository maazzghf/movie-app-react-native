// services/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@favorites_movies';

export const getFavorites = async () => {
  const json = await AsyncStorage.getItem(FAVORITES_KEY);
  return json ? JSON.parse(json) : [];
};

export const saveFavorite = async (movie: any) => {
  const favorites = await getFavorites();
  const exists = favorites.find((m: any) => m.id === movie.id);
  if (!exists) {
    favorites.push(movie);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
};

export const removeFavorite = async (movieId: number) => {
  const favorites = await getFavorites();
  const newFavorites = favorites.filter((m: any) => m.id !== movieId);
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
};

export const isFavorite = async (movieId: number) => {
  const favorites = await getFavorites();
  return favorites.some((m: any) => m.id === movieId);
};

import { View, Text, TouchableOpacity, Image, Dimensions, Animated } from "react-native";
import React, { useEffect, useState } from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";
import { saveFavorite, removeFavorite, isFavorite } from "@/services/storage";

const { width } = Dimensions.get("window"); 
const CARD_WIDTH = (width - 60) / 3;

const MovieCard = ({ id, poster_path, title, vote_average, release_date }: Movie) => {
  const [favorite, setFavorite] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fadeAnim] = useState(new Animated.Value(0));

  const checkFavorite = async () => {
    const fav = await isFavorite(id);
    setFavorite(fav);
  };

  useEffect(() => {
    checkFavorite();
  }, []);

  const showMessage = (msg: string) => {
    setMessage(msg);
    Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    setTimeout(() => {
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => setMessage(null));
    }, 1500);
  };

  const toggleFavorite = async () => {
    if (favorite) {
      await removeFavorite(id);
      setFavorite(false);
      showMessage("Removed from saved movies!");
    } else {
      await saveFavorite({ id, poster_path, title, vote_average, release_date });
      setFavorite(true);
      showMessage("Added to saved movies!");
    }
  };

  return (
    <View style={{ width: CARD_WIDTH }} className="mb-5 relative">
      {/* Save button */}
      <TouchableOpacity
        className="absolute top-1 right-1 z-10 bg-black rounded-full p-1"
        onPress={toggleFavorite}
      >
        <Image source={favorite ? icons.close : icons.plus} className="w-5 h-5"/>
      </TouchableOpacity>

      {/* Movie Poster & Title */}
      <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity>
          <Image
            source={{
              uri: poster_path
                ? `https://image.tmdb.org/t/p/w500${poster_path}`
                : "https://via.placeholder.com/600x400/1a1a1a/ffffff.png",
            }}
            style={{ width: CARD_WIDTH, height: 180, borderRadius: 10 }}
            resizeMode="cover"
          />
          <Text style={{ color: "white", fontSize: 12, fontWeight: "bold", marginTop: 5 }} numberOfLines={1}>
            {title}
          </Text>
        </TouchableOpacity>
      </Link>

      {/* Success / Removed Message */}
      {message && (
        <Animated.View style={{
          position: 'absolute',
          bottom: -30,
          left: 0,
          right: 0,
          opacity: fadeAnim,
          backgroundColor: 'rgba(0,0,0,0.8)',
          padding: 5,
          borderRadius: 5,
          alignItems: 'center',
        }}>
          <Text className="text-white text-xs">{message}</Text>
        </Animated.View>
      )}
    </View>
  );
};

export default MovieCard;

import { View, Text, Image, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useLayoutEffect } from 'react';
import { NEWS } from '../data/dummy-data';
import { Ionicons } from '@expo/vector-icons';

function NewsDetailScreen({ route, navigation }) {
  const newsId = route.params.newsId;

  const selectedNews = NEWS.find((item) => item.id === newsId);

  // Header Bookmark Button (placeholder for next week)
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() => {}}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <Ionicons name="bookmark-outline" size={24} color="black" />
        </Pressable>
      ),
    });
  }, [navigation]);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: selectedNews.imageUrl }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.headline}>{selectedNews.headline}</Text>
        <Text style={styles.meta}>
          {selectedNews.date} • {selectedNews.agency}
        </Text>
        <Text style={styles.author}>By {selectedNews.author}</Text>

        <Text style={styles.description}>{selectedNews.description}</Text>
      </View>
    </ScrollView>
  );
}

export default NewsDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  pressed: {
    opacity: 0.5,
  },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 16,
  },
  headline: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    marginBottom: 8,
  },
  meta: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  author: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    marginBottom: 16,
  },
  description: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    lineHeight: 22,
  },
});

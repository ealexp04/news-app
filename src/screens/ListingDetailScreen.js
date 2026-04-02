import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useLayoutEffect, useContext } from 'react';
import { Ionicons } from '@expo/vector-icons';

import { NEWS } from '../data/dummy-data';
import { BookmarksContext } from '../store/context/bookmarks-context';

function ListingDetailScreen({ route, navigation }) {
  const bookmarksCtx = useContext(BookmarksContext);

  // Get the ID passed from the ListItem press
  const newsId = route.params.newsId;

  // Find the selected news item
  const selectedNews = NEWS.find((item) => item.id === newsId);

  // Check if this item is already bookmarked
  const isBookmarked = bookmarksCtx.ids.includes(newsId);

  // Toggle bookmark state
  function toggleBookmarkHandler() {
    if (isBookmarked) {
      bookmarksCtx.removeBookmark(newsId);
    } else {
      bookmarksCtx.addBookmark(newsId);
    }
  }

  // Set the header button icon dynamically
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Ionicons
          name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
          size={28}
          color="#333"
          onPress={toggleBookmarkHandler}
        />
      ),
    });
  }, [navigation, toggleBookmarkHandler, isBookmarked]);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: selectedNews.imageUrl }} style={styles.image} />

      <Text style={styles.headline}>{selectedNews.headline}</Text>

      <Text style={styles.meta}>
        {selectedNews.date} • {selectedNews.author} • {selectedNews.agency}
      </Text>

      <Text style={styles.description}>{selectedNews.description}</Text>
    </ScrollView>
  );
}

export default ListingDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    marginBottom: 16,
  },
  headline: {
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    marginBottom: 8,
    color: '#222',
  },
  meta: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  description: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
  },
});

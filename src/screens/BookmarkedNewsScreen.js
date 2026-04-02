import { View, Text, StyleSheet } from 'react-native';
import { useContext } from 'react';

import { BookmarksContext } from '../store/context/bookmarks-context';
import { NEWS } from '../data/dummy-data'; // adjust path if needed
import NewsList from '../components/NewsList'; // adjust path if needed

function BookmarkedNewsScreen() {
  const bookmarksCtx = useContext(BookmarksContext);

  // Filter dummy data to only bookmarked items
  const bookmarkedNews = NEWS.filter((item) =>
    bookmarksCtx.ids.includes(item.id)
  );

  if (bookmarkedNews.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>No bookmarked news yet.</Text>
      </View>
    );
  }

  return <NewsList items={bookmarkedNews} />;
}

export default BookmarkedNewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  text: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});

import { View, StyleSheet } from 'react-native';
import NewsList from '../components/NewsList';
import { NEWS } from '../data/dummy-data';

function WorldNewsScreen() {
  // Filter for World News only
  const worldNews = NEWS.filter((item) => {
    return item.agency === 'BBC' || item.agency === 'NHK' || item.agency === 'Al Jazeera' || item.agency === 'Reuters';
  });

  return (
    <View style={styles.container}>
      <NewsList items={worldNews} />
    </View>
  );
}

export default WorldNewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});

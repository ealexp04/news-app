import { View, StyleSheet } from 'react-native';
import NewsList from '../components/NewsList';
import { NEWS } from '../data/dummy-data';

function SportsNewsScreen() {
  // Filter for Sports News only
  const sportsNews = NEWS.filter((item) => {
    return (
      item.agency === 'ESPN' ||
      item.agency === 'Sky Sports' ||
      item.agency === 'CBS Sports'
    );
  });

  return (
    <View style={styles.container}>
      <NewsList items={sportsNews} />
    </View>
  );
}

export default SportsNewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});

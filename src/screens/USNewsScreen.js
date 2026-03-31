import { View, StyleSheet } from 'react-native';
import NewsList from '../components/NewsList';
import { NEWS } from '../data/dummy-data';

function USNewsScreen() {
  // Filter for US news only
  const usNews = NEWS.filter((item) => {
    return item.agency === 'CNN' || item.agency === 'FOX' || item.agency === 'NBC';
  });

  return (
    <View style={styles.container}>
      <NewsList items={usNews} />
    </View>
  );
}

export default USNewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});

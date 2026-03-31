import { View, Text, StyleSheet } from 'react-native';

function BookmarkedNewsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Bookmarked News will appear here next week.
      </Text>
    </View>
  );
}

export default BookmarkedNewsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  text: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#555',
  },
});

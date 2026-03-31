import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function NewsListItem({ id, headline, date, imageUrl }) {
  const navigation = useNavigation();

  function pressHandler() {
    navigation.navigate('NewsDetail', {
      newsId: id,
    });
  }

  return (
    <Pressable 
      onPress={pressHandler} 
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Image source={{ uri: imageUrl }} style={styles.image} />

      <View style={styles.textContainer}>
        <Text style={styles.headline}>{headline}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </Pressable>
  );
}

export default NewsListItem;

const styles = StyleSheet.create({
  container: {
    margin: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 4,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: 180,
  },
  textContainer: {
    padding: 10,
  },
  headline: {
    fontFamily: 'Poppins-Bold',
    fontSize: 16,
    marginBottom: 4,
  },
  date: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#555',
  },
});

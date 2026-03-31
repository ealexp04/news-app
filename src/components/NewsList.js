import { FlatList } from 'react-native';
import NewsListItem from './NewsListItem';

function NewsList({ items }) {
  function renderNewsItem(itemData) {
    const item = itemData.item;

    return (
      <NewsListItem
        id={item.id}
        headline={item.headline}
        date={item.date}
        imageUrl={item.imageUrl}
      />
    );
  }

  return (
    <FlatList 
      data={items} 
      keyExtractor={(item) => item.id} 
      renderItem={renderNewsItem}
    />
  );
}

export default NewsList;

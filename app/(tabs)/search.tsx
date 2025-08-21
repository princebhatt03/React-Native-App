import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const allImages = Array.from({ length: 30 }).map((_, i) => ({
  id: i.toString(),
  image: `https://picsum.photos/500/500?random=${i + 1}`,
  tags: i % 2 === 0 ? 'nature travel' : 'city fashion',
}));

export default function SearchScreen() {
  const [search, setSearch] = useState('');

  // Filter images by search term
  const filteredImages = allImages.filter(img =>
    img.tags.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <TextInput
        style={styles.searchBar}
        placeholder="Search"
        value={search}
        onChangeText={setSearch}
      />

      {/* Image Grid */}
      <FlatList
        data={filteredImages}
        numColumns={3}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBar: {
    backgroundColor: '#f0f0f0',
    margin: 10,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  grid: {
    paddingBottom: 60,
  },
  image: {
    width: '32%',
    height: 130,
    margin: '0.5%',
    borderRadius: 6,
  },
});

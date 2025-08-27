// app/(tabs)/search.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMG_SIZE = (SCREEN_WIDTH - 4) / 3;

const IMAGES = Array.from({ length: 30 }).map((_, i) => ({
  id: String(i),
  uri: `https://picsum.photos/500/500?random=${i + 1}`,
  tags: i % 3 === 0 ? 'nature travel' : i % 2 === 0 ? 'food' : 'city',
}));

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      IMAGES.filter(img =>
        img.tags.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchRow}>
        <Ionicons
          name="search"
          size={18}
          color="#777"
        />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search"
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.tile}>
            <Image
              source={{ uri: item.uri }}
              style={styles.image}
            />
          </TouchableOpacity>
        )}
        contentContainerStyle={{ padding: 1 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f1f1f1',
  },
  searchInput: { marginLeft: 8, flex: 1 },
  tile: { width: IMG_SIZE, height: IMG_SIZE, margin: 0.5 },
  image: { width: '100%', height: '100%' },
});

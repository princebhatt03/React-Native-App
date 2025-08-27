// app/(tabs)/reels.tsx
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const REELS = Array.from({ length: 8 }).map((_, i) => ({
  id: i.toString(),
  user: `creator${i + 1}`,
  thumb: `https://picsum.photos/600/900?random=${i + 11}`,
  description: `Short reel description ${i + 1}`,
}));

const HEIGHT = Dimensions.get('window').height;

export default function ReelsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={REELS}
        keyExtractor={i => i.id}
        pagingEnabled
        horizontal={false}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ImageBackground
            source={{ uri: item.thumb }}
            style={styles.reel}>
            <View style={styles.reelFooter}>
              <View>
                <Text style={styles.reelUser}>@{item.user}</Text>
                <Text style={styles.reelDesc}>{item.description}</Text>
              </View>
              <View style={styles.rightActions}>
                <TouchableOpacity style={styles.iconWrap}>
                  <Ionicons
                    name="heart"
                    size={28}
                    color="#fff"
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconWrap}>
                  <Ionicons
                    name="chatbubble-outline"
                    size={28}
                    color="#fff"
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconWrap}>
                  <Ionicons
                    name="share-outline"
                    size={28}
                    color="#fff"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  reel: {
    width: '100%',
    height: HEIGHT - 60,
    justifyContent: 'flex-end',
    backgroundColor: '#111',
  },
  reelFooter: {
    flexDirection: 'row',
    padding: 14,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  reelUser: { color: '#fff', fontWeight: '700', marginBottom: 6 },
  reelDesc: { color: '#ccc', maxWidth: '70%' },
  rightActions: { alignItems: 'center' },
  iconWrap: {
    marginBottom: 16,
    alignItems: 'center',
  },
});

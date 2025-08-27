// app/index.tsx
import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen() {
  const stories = [
    {
      id: '1',
      name: 'Your Story',
      img: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
    {
      id: '2',
      name: 'Alice',
      img: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
    {
      id: '3',
      name: 'John',
      img: 'https://randomuser.me/api/portraits/men/3.jpg',
    },
    {
      id: '4',
      name: 'Emma',
      img: 'https://randomuser.me/api/portraits/women/4.jpg',
    },
  ];

  const posts = [
    {
      id: '1',
      user: 'Alice',
      userImg: 'https://randomuser.me/api/portraits/women/2.jpg',
      postImg: 'https://picsum.photos/400/300?random=1',
      caption: 'Beautiful day 🌸',
    },
    {
      id: '2',
      user: 'John',
      userImg: 'https://randomuser.me/api/portraits/men/3.jpg',
      postImg: 'https://picsum.photos/400/300?random=2',
      caption: 'Vacation vibes 🏖️',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Stories */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={stories}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.storyContainer}>
            <Image
              source={{ uri: item.img }}
              style={styles.storyImage}
            />
            <Text style={styles.storyText}>{item.name}</Text>
          </View>
        )}
        style={{ marginVertical: 10 }}
      />

      {/* Posts */}
      {posts.map(post => (
        <View
          key={post.id}
          style={styles.postContainer}>
          <View style={styles.postHeader}>
            <Image
              source={{ uri: post.userImg }}
              style={styles.userImage}
            />
            <Text style={styles.userName}>{post.user}</Text>
          </View>
          <Image
            source={{ uri: post.postImg }}
            style={styles.postImage}
          />
          <Text style={styles.caption}>
            <Text style={{ fontWeight: 'bold' }}>{post.user} </Text>
            {post.caption}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  storyContainer: { alignItems: 'center', marginHorizontal: 8 },
  storyImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: 'red',
  },
  storyText: { fontSize: 12, marginTop: 4 },
  postContainer: { marginBottom: 20 },
  postHeader: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  userImage: { width: 35, height: 35, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: 'bold', fontSize: 14 },
  postImage: { width: '100%', height: 300 },
  caption: { padding: 10, fontSize: 14 },
});

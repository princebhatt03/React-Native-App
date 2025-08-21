import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const user = {
  name: 'John Doe',
  username: '@johndoe',
  bio: '🌍 Traveler | 📸 Photographer | 💻 Developer',
  profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
  posts: 24,
  followers: 1200,
  following: 530,
};

const posts = Array.from({ length: 12 }).map((_, i) => ({
  id: i.toString(),
  image: `https://picsum.photos/300/300?random=${i + 1}`,
}));

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: user.profileImage }}
          style={styles.avatar}
        />
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.posts}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.following}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      {/* User Info */}
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.username}>{user.username}</Text>
      <Text style={styles.bio}>{user.bio}</Text>

      {/* Edit Profile Button */}
      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editButtonText}>Edit Profile</Text>
      </TouchableOpacity>

      {/* Posts Grid */}
      <FlatList
        data={posts}
        numColumns={3}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item.image }}
            style={styles.postImage}
          />
        )}
        contentContainerStyle={styles.postsContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
  },
  stats: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  statLabel: {
    fontSize: 14,
    color: 'gray',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 4,
  },
  username: {
    fontSize: 14,
    color: 'gray',
  },
  bio: {
    fontSize: 14,
    marginVertical: 6,
  },
  editButton: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
    paddingVertical: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  editButtonText: {
    fontWeight: '600',
  },
  postsContainer: {
    marginTop: 8,
  },
  postImage: {
    width: '32%',
    height: 120,
    margin: '0.5%',
    borderRadius: 6,
  },
});

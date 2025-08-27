// app/(tabs)/messages.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type ChatItem = {
  id: string;
  user: string;
  avatar: string;
  lastMessage: string;
  unread?: number;
};

const CHATS: ChatItem[] = Array.from({ length: 10 }).map((_, i) => ({
  id: String(i),
  user: `friend${i + 1}`,
  avatar: `https://i.pravatar.cc/150?img=${i + 5}`,
  lastMessage: `Hey — this is message ${i + 1}`,
  unread: i % 3 === 0 ? i + 1 : 0,
}));

export default function MessagesScreen() {
  const [search, setSearch] = useState('');

  const filtered = CHATS.filter(c =>
    c.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <TouchableOpacity>
          <Ionicons
            name="create-outline"
            size={22}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <Ionicons
          name="search"
          size={18}
          color="#777"
        />
        <TextInput
          placeholder="Search"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatRow}>
            <Image
              source={{ uri: item.avatar }}
              style={styles.avatar}
            />
            <View style={styles.chatInfo}>
              <Text style={styles.chatUser}>{item.user}</Text>
              <Text
                style={styles.chatMsg}
                numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
            {item.unread ? (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            ) : null}
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { fontSize: 20, fontWeight: '700' },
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
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  avatar: { width: 52, height: 52, borderRadius: 26, marginRight: 12 },
  chatInfo: { flex: 1 },
  chatUser: { fontWeight: '700' },
  chatMsg: { color: '#666', marginTop: 4 },
  unreadBadge: {
    backgroundColor: '#ff3b30',
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: { color: '#fff', fontWeight: '700' },
});

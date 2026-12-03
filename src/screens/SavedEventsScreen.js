// SavedEventsScreen hien thi cac su kien nguoi dung da luu.
import EventPoster from '../components/EventPoster';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomBar } from '../components';
import { events } from '../data/events';

export default function SavedEventsScreen({ savedEvents, onToggleSaved, onNavigate, onOpenEvent, unreadCount = 0 }) {
  const items = events.filter((event) => savedEvents.includes(event.id));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Saved events</Text>
        {items.map((event) => (
          <Pressable key={event.id} onPress={() => onOpenEvent(event)} style={styles.card}>
            <EventPoster event={event} style={styles.art}/>
            <View style={styles.info}>
              <Text style={styles.title}>{event.title}</Text>
              <Text style={styles.place}>{event.date}  ·  {event.place}</Text>
            </View>
            <Pressable onPress={() => onToggleSaved(event.id)} hitSlop={8}>
              <Text style={styles.remove}>♥</Text>
            </Pressable>
          </Pressable>
        ))}
        {items.length === 0 && (
          <View style={styles.emptyWrap}>
            <Image source={require('../../assets/figma/ic_calendar_for_no_events.png')} style={{width:150,height:150,marginBottom:18}} resizeMode="contain"/><Text style={styles.empty}>You have no saved events yet.</Text>
            <Pressable onPress={() => onNavigate('home')} style={styles.exploreButton}>
              <Text style={styles.exploreText}>Explore events</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
      <BottomBar active="saved" onNavigate={onNavigate} unreadCount={unreadCount} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: 24, paddingBottom: 24 },
  heading: { color: '#120D26', fontSize: 24, fontWeight: '600', marginBottom: 22 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f5' },
  art: { width: 65, height: 65, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 24 },
  info: { flex: 1, paddingHorizontal: 12 },
  title: { color: '#120D26', fontWeight: '600', fontSize: 14 },
  place: { color: '#807D8B', fontSize: 11, marginTop: 6 },
  remove: { color: '#5669FF', fontSize: 24, padding: 8 },
  emptyWrap: { alignItems: 'center', marginTop: 40 },
  empty: { color: '#807D8B', textAlign: 'center', fontSize: 14 },
  exploreButton: { marginTop: 16, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12, backgroundColor: '#5669FF' },
  exploreText: { color: '#fff', fontSize: 13, fontWeight: '700' },
});

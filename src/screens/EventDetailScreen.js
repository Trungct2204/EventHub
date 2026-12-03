
import EventPoster from '../components/EventPoster';

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function EventDetailScreen({
  event,
  isSaved,
  onToggleSaved,
  onBook,
  onBack,
  onOpenOrganizer,
}) {
  if (!event) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Pressable onPress={onBack}>
            <Text style={styles.back}>← Back</Text>
          </Pressable>

          <Text style={styles.missing}>
            Event not found.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable onPress={onBack} hitSlop={12}>
            <Text style={styles.backIcon}>←</Text>
          </Pressable>

          <Text style={styles.headerTitle}>
            Event Details
          </Text>

          <Pressable
            style={styles.bookmarkButton}
            onPress={() => onToggleSaved(event.id)}
          >
            <Text style={styles.bookmarkIcon}>
              {isSaved ? '♥' : '♡'}
            </Text>
          </Pressable>
        </View>

        {/* EVENT POSTER */}
        <EventPoster
          event={event}
          detail
          style={styles.hero}
        />

        {/* EVENT CATEGORY */}
        <Text style={styles.category}>
          {event.category}
        </Text>

        {/* EVENT TITLE */}
        <Text style={styles.title}>
          {event.title}
        </Text>

        {/* EVENT DATE */}
        <View style={styles.metaRow}>
          <View style={styles.iconBox}>
            <Text style={styles.metaIcon}>◷</Text>
          </View>

          <View style={styles.metaInfo}>
            <Text style={styles.metaTitle}>
              {event.date}
            </Text>

            <Text style={styles.metaSubtitle}>
              {event.time}
            </Text>
          </View>
        </View>

        {/* EVENT LOCATION */}
        <View style={styles.metaRow}>
          <View style={styles.iconBox}>
            <Text style={styles.metaIcon}>⌖</Text>
          </View>

          <View style={styles.metaInfo}>
            <Text style={styles.metaTitle}>
              {event.place}
            </Text>

            <Text style={styles.metaSubtitle}>
              Event location
            </Text>
          </View>
        </View>

        {/* ORGANIZER PROFILE */}
        <View style={styles.organizerRow}>
          <Pressable
            style={styles.organizerInfo}
            onPress={onOpenOrganizer}
          >
            <Image
              source={require('../../assets/figma/img_user_ashfak.png')}
              style={styles.organizerAvatar}
              resizeMode="cover"
            />

            <View style={styles.organizerText}>
              <Text style={styles.organizerName}>
                David Silbia
              </Text>

              <Text style={styles.organizerLabel}>
                Organizer
              </Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.profileButton}
            onPress={onOpenOrganizer}
          >
            <Text style={styles.profileButtonText}>
              View Profile
            </Text>
          </Pressable>
        </View>

        {/* ABOUT EVENT */}
        <Text style={styles.infoTitle}>
          About Event
        </Text>

        <Text style={styles.description}>
          {event.description}
        </Text>

        <Text style={styles.body}>
          Join the EventHub community for a carefully
          curated experience. Your ticket includes
          access to the event venue and all scheduled
          activities.
        </Text>

        {/* SAVE EVENT */}
        <Pressable
          onPress={() => onToggleSaved(event.id)}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.saveText}>
            {isSaved ? '♥ Saved event' : '♡ Save event'}
          </Text>
        </Pressable>
      </ScrollView>

      {/* BUY TICKET BUTTON */}
      <View style={styles.footer}>
        <Pressable
          onPress={onBook}
          style={({ pressed }) => [
            styles.ticketButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.ticketText}>
            BUY TICKET
          </Text>

          <View style={styles.ticketArrow}>
            <Text style={styles.arrowText}>→</Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

// =====================================
// STYLE EVENT DETAILS
// =====================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },

  back: {
    color: '#5669FF',
    fontWeight: '700',
    marginBottom: 18,
  },

  backIcon: {
    color: '#120D26',
    fontSize: 26,
  },

  headerTitle: {
    color: '#120D26',
    fontSize: 23,
    fontWeight: '600',
  },

  bookmarkButton: {
    marginLeft: 'auto',
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EEF0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bookmarkIcon: {
    color: '#5669FF',
    fontSize: 24,
  },

  missing: {
    color: '#716E80',
    fontSize: 15,
    marginTop: 20,
  },

  hero: {
    height: 210,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  category: {
    color: '#5669FF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 20,
    textTransform: 'uppercase',
  },

  title: {
    color: '#120D26',
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 20,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 17,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EEF0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  metaIcon: {
    color: '#5669FF',
    fontSize: 25,
  },

  metaInfo: {
    flex: 1,
    marginLeft: 14,
  },

  metaTitle: {
    color: '#120D26',
    fontSize: 16,
    fontWeight: '500',
  },

  metaSubtitle: {
    color: '#807D8B',
    fontSize: 13,
    marginTop: 5,
  },

  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },

  organizerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  organizerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#EEEEF2',
  },

  organizerText: {
    flex: 1,
    marginLeft: 13,
  },

  organizerName: {
    color: '#120D26',
    fontSize: 16,
    fontWeight: '600',
  },

  organizerLabel: {
    color: '#807D8B',
    fontSize: 13,
    marginTop: 5,
  },

  profileButton: {
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 8,
  },

  profileButtonText: {
    color: '#5669FF',
    fontSize: 12,
    fontWeight: '600',
  },

  infoTitle: {
    color: '#120D26',
    fontSize: 19,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 12,
  },

  description: {
    color: '#45434F',
    fontSize: 15,
    lineHeight: 25,
  },

  body: {
    color: '#716E80',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 10,
  },

  saveButton: {
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#5669FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  saveText: {
    color: '#5669FF',
    fontSize: 14,
    fontWeight: '600',
  },

  footer: {
    paddingHorizontal: 30,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F1F5',
  },

  ticketButton: {
    height: 56,
    borderRadius: 14,
    backgroundColor: '#5669FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5669FF',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    elevation: 4,
  },

  ticketText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 1,
  },

  ticketArrow: {
    position: 'absolute',
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3D56F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrowText: {
    fontSize: 22,
    color: '#FFFFFF',
  },

  pressed: {
    opacity: 0.75,
  },
});

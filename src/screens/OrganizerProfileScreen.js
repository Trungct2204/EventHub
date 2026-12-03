
import { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const BLUE = '#5669FF';

const AVATAR = require('../../assets/figma/img_person_1.png');

const EVENT_IMAGES = [
  require('../../assets/figma/img_card1.png'),
  require('../../assets/figma/img_card2.png'),
  require('../../assets/figma/img_card3.png'),
  require('../../assets/figma/img_card4.png'),
];

const REVIEWS = [
  {
    id: 1,
    name: 'Rocks Velkeinjen',
    rating: 4,
    date: '10 Feb',
    avatar: require('../../assets/figma/img_going_1.png'),
    text: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 2,
    name: 'Angelina Zolly',
    rating: 4,
    date: '10 Feb',
    avatar: require('../../assets/figma/img_going_2.png'),
    text: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 3,
    name: 'Zenifero Bolex',
    rating: 5,
    date: '10 Feb',
    avatar: require('../../assets/figma/img_going_3.png'),
    text: 'Amazing events and a wonderful experience.',
  },
];

export default function OrganizerProfileScreen({
  events = [],
  following = false,
  onToggleFollow,
  onBack,
  onOpenEvent,
}) {
  const [activeTab, setActiveTab] = useState('ABOUT');
  const [expanded, setExpanded] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages(current => [
      ...current,
      message.trim(),
    ]);

    setMessage('');
  };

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

          <Pressable
            hitSlop={12}
            onPress={() => setShowMenu(true)}
          >
            <Text style={styles.moreIcon}>⋮</Text>
          </Pressable>
        </View>

        {/* ORGANIZER PROFILE */}
        <View style={styles.profileHeader}>
          <Image
            source={AVATAR}
            style={styles.avatar}
            resizeMode="cover"
          />

          <Text style={styles.name}>
            David Silbia
          </Text>

          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                350
              </Text>

              <Text style={styles.statLabel}>
                Following
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {346 + Number(following)}
              </Text>

              <Text style={styles.statLabel}>
                Followers
              </Text>
            </View>
          </View>
        </View>

        {/* FOLLOW AND MESSAGES */}
        <View style={styles.actions}>
          <Pressable
            onPress={onToggleFollow}
            style={[
              styles.followButton,
              following && styles.followingButton,
            ]}
          >
            <Text style={styles.followText}>
              {following ? '✓ Following' : '+ Follow'}
            </Text>
          </Pressable>

          <Pressable
            style={styles.messageButton}
            onPress={() => setShowMessages(true)}
          >
            <Text style={styles.messageText}>
              ♧ Messages
            </Text>
          </Pressable>
        </View>

        {/* TABS */}
        <View style={styles.tabs}>
          {['ABOUT', 'EVENT', 'REVIEWS'].map(tab => (
            <Pressable
              key={tab}
              style={styles.tab}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab &&
                    styles.activeTabText,
                ]}
              >
                {tab}
              </Text>

              <View
                style={[
                  styles.tabLine,
                  activeTab === tab &&
                    styles.activeTabLine,
                ]}
              />
            </Pressable>
          ))}
        </View>

        {/* ABOUT */}
        {activeTab === 'ABOUT' && (
          <View style={styles.content}>
            <Text style={styles.aboutText}>
              Enjoy your favorite dish and a lovely time
              with your friends and family. Food from
              local food trucks will be available for
              purchase.

              {expanded
                ? ' Discover amazing events and create memorable experiences together.'
                : ''}

              {' '}

              <Text
                style={styles.readMore}
                onPress={() =>
                  setExpanded(value => !value)
                }
              >
                {expanded ? 'Read Less' : 'Read More'}
              </Text>
            </Text>
          </View>
        )}

        {/* EVENT */}
        {activeTab === 'EVENT' && (
          <View style={styles.content}>
            {events.map((event, index) => (
              <Pressable
                key={event.id}
                style={styles.eventCard}
                onPress={() => onOpenEvent?.(event)}
              >
                <Image
                  source={
                    EVENT_IMAGES[
                      index % EVENT_IMAGES.length
                    ]
                  }
                  style={styles.eventImage}
                  resizeMode="cover"
                />

                <View style={styles.eventInfo}>
                  <Text style={styles.eventDate}>
                    {event.date} - {event.time}
                  </Text>

                  <Text
                    style={styles.eventTitle}
                    numberOfLines={2}
                  >
                    {event.title}
                  </Text>
                </View>
              </Pressable>
            ))}

            {events.length === 0 && (
              <Text style={styles.emptyText}>
                No events available.
              </Text>
            )}
          </View>
        )}

        {/* REVIEWS */}
        {activeTab === 'REVIEWS' && (
          <View style={styles.content}>
            {REVIEWS.map(review => (
              <View
                key={review.id}
                style={styles.reviewRow}
              >
                <Image
                  source={review.avatar}
                  style={styles.reviewAvatar}
                />

                <View style={styles.reviewContent}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewName}>
                      {review.name}
                    </Text>

                    <Text style={styles.reviewDate}>
                      {review.date}
                    </Text>
                  </View>

                  <Text style={styles.stars}>
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                  </Text>

                  <Text style={styles.reviewText}>
                    {review.text}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* ORGANIZER MENU */}
      <Modal
        transparent
        visible={showMenu}
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setShowMenu(false)}
        >
          <Pressable
            style={styles.modalPanel}
            onPress={event => event.stopPropagation()}
          >
            <Text style={styles.modalTitle}>
              David Silbia
            </Text>

            <Pressable
              style={styles.menuRow}
              onPress={() => {
                setShowMenu(false);
                setActiveTab('ABOUT');
              }}
            >
              <Text style={styles.menuText}>
                About organizer
              </Text>
            </Pressable>

            <Pressable
              style={styles.menuRow}
              onPress={() => {
                setShowMenu(false);
                setActiveTab('EVENT');
              }}
            >
              <Text style={styles.menuText}>
                View events
              </Text>
            </Pressable>

            <Pressable
              style={styles.menuRow}
              onPress={() => setShowMenu(false)}
            >
              <Text style={styles.menuText}>
                Close
              </Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>

      {/* MESSAGES DEMO */}
      <Modal
        visible={showMessages}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMessages(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.chatPanel}>
            <View style={styles.chatHeader}>
              <Text style={styles.modalTitle}>
                David Silbia
              </Text>

              <Pressable
                onPress={() => setShowMessages(false)}
              >
                <Text style={styles.moreIcon}>×</Text>
              </Pressable>
            </View>

            <Text style={styles.demoLabel}>
              Demo conversation — local only
            </Text>

            <ScrollView style={styles.chatBody}>
              {messages.map((item, index) => (
                <View
                  key={index}
                  style={styles.messageBubble}
                >
                  <Text style={styles.bubbleText}>
                    {item}
                  </Text>
                </View>
              ))}
            </ScrollView>

            <View style={styles.chatInputRow}>
              <TextInput
                style={styles.chatInput}
                placeholder="Type a message..."
                value={message}
                onChangeText={setMessage}
                onSubmitEditing={sendMessage}
              />

              <Pressable
                style={styles.sendButton}
                onPress={sendMessage}
              >
                <Text style={styles.sendText}>Send</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  backIcon: {
    fontSize: 26,
    color: '#120D26',
  },

  moreIcon: {
    fontSize: 26,
    color: '#120D26',
  },

  profileHeader: {
    alignItems: 'center',
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#EEEEF2',
  },

  name: {
    fontSize: 24,
    fontWeight: '600',
    color: '#120D26',
    marginTop: 18,
  },

  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },

  statItem: {
    width: 108,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#120D26',
  },

  statLabel: {
    color: '#99979F',
    fontSize: 13,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E6E6EB',
  },

  actions: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 24,
  },

  followButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  followingButton: {
    backgroundColor: '#394BD9',
  },

  followText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },

  messageButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  messageText: {
    color: BLUE,
    fontSize: 15,
  },

  tabs: {
    flexDirection: 'row',
    marginTop: 22,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
  },

  tabText: {
    color: '#807D8B',
    fontSize: 14,
    paddingVertical: 12,
  },

  activeTabText: {
    color: BLUE,
    fontWeight: '600',
  },

  tabLine: {
    width: 62,
    height: 3,
    borderRadius: 3,
    backgroundColor: 'transparent',
  },

  activeTabLine: {
    backgroundColor: BLUE,
  },

  content: {
    marginTop: 22,
  },

  aboutText: {
    fontSize: 15,
    lineHeight: 25,
    color: '#45434F',
  },

  readMore: {
    color: BLUE,
  },

  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 9,
    marginBottom: 15,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 2,
  },

  eventImage: {
    width: 80,
    height: 92,
    borderRadius: 10,
  },

  eventInfo: {
    flex: 1,
    marginLeft: 13,
  },

  eventDate: {
    color: BLUE,
    fontSize: 11,
    textTransform: 'uppercase',
    marginBottom: 7,
  },

  eventTitle: {
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '600',
    color: '#120D26',
  },

  emptyText: {
    textAlign: 'center',
    color: '#807D8B',
    padding: 20,
  },

  reviewRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },

  reviewAvatar: {
    width: 35,
    height: 35,
    borderRadius: 18,
  },

  reviewContent: {
    flex: 1,
  },

  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  reviewName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#120D26',
  },

  reviewDate: {
    color: '#B0AEB8',
    fontSize: 11,
  },

  stars: {
    color: '#FFBE38',
    fontSize: 18,
    marginTop: 4,
  },

  reviewText: {
    color: '#45434F',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 6,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  modalPanel: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#120D26',
  },

  menuRow: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEF2',
  },

  menuText: {
    fontSize: 15,
    color: '#120D26',
  },

  chatPanel: {
    width: '100%',
    maxWidth: 400,
    height: '75%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
  },

  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  demoLabel: {
    color: '#807D8B',
    fontSize: 12,
    marginVertical: 10,
  },

  chatBody: {
    flex: 1,
  },

  messageBubble: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
    backgroundColor: BLUE,
    borderRadius: 14,
    padding: 12,
    marginVertical: 6,
  },

  bubbleText: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },

  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E6E6EB',
    borderRadius: 10,
    padding: 12,
  },

  sendButton: {
    backgroundColor: BLUE,
    borderRadius: 10,
    padding: 12,
  },

  sendText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

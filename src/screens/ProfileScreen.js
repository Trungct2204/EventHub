
import { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const BLUE = '#5669FF';

const AVATAR = require('../../assets/figma/img_person_1.png');

const INTERESTS = [
  { name: 'Games Online', color: '#7479EB' },
  { name: 'Concert', color: '#F0635A' },
  { name: 'Music', color: '#F59762' },
  { name: 'Art', color: '#9268E8' },
  { name: 'Movie', color: '#29CC91' },
  { name: 'Others', color: '#46CDEB' },
];

const MENU_ITEMS = [
  { key: 'personalInfo', label: 'Personal information' },
  { key: 'myTickets', label: 'My tickets' },
  { key: 'saved', label: 'Saved events' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'settings', label: 'Settings' },
  { key: 'helpCenter', label: 'Help center' },
];

export default function ProfileScreen({
  onNavigate,
  onLogout,
  user,
  onUpdateUser,
  savedCount = 0,
  joinedCount = 0,
  unreadCount = 0,
}) {
  const [expanded, setExpanded] = useState(false);
  const [changing, setChanging] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const [selected, setSelected] = useState(
    user?.interests ?? INTERESTS.map(item => item.name)
  );

  const bio =
    user?.bio ||
    'Enjoy your favorite dish and a lovely time with your friends and family. Food from local food trucks will be available for purchase.';

  const toggleInterest = interest => {
    if (!changing) return;

    setSelected(current =>
      current.includes(interest)
        ? current.filter(item => item !== interest)
        : [...current, interest]
    );
  };

  const handleChange = () => {
    if (changing) {
      onUpdateUser?.({ interests: selected });
    }

    setChanging(value => !value);
  };

  const navigate = key => {
    setShowMenu(false);
    onNavigate(key);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable
            hitSlop={12}
            onPress={() => onNavigate('home')}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>

          <Text style={styles.heading}>Profile</Text>

          <Pressable
            hitSlop={12}
            style={styles.menuButton}
            onPress={() => setShowMenu(true)}
          >
            <Text style={styles.moreIcon}>⋮</Text>
          </Pressable>
        </View>

        {/* AVATAR AND USER NAME */}
        <View style={styles.profileHeader}>
          <Image
            source={AVATAR}
            style={styles.avatar}
            resizeMode="cover"
            accessibilityLabel="Profile avatar"
          />

          <Text style={styles.name}>
            {user?.name || 'Ashfak Sayem'}
          </Text>

          {/* FOLLOWING AND FOLLOWERS */}
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {user?.following ?? 350}
              </Text>

              <Text style={styles.statLabel}>
                Following
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {user?.followers ?? 346}
              </Text>

              <Text style={styles.statLabel}>
                Followers
              </Text>
            </View>
          </View>

          {/* EDIT PROFILE */}
          <Pressable
            style={styles.editButton}
            onPress={() => onNavigate('personalInfo')}
          >
            <Text style={styles.editIcon}>✎</Text>
            <Text style={styles.editText}>
              Edit Profile
            </Text>
          </Pressable>
        </View>

        {/* ABOUT ME */}
        <View style={styles.aboutSection}>
          <Text style={styles.sectionTitle}>
            About Me
          </Text>

          <Text style={styles.aboutText}>
            {!expanded && bio.length > 160
              ? `${bio.slice(0, 160)}...`
              : bio}

            {' '}

            <Text
              style={styles.readMore}
              onPress={() => setExpanded(value => !value)}
            >
              {expanded ? 'Read Less' : 'Read More'}
            </Text>
          </Text>
        </View>

        {/* INTEREST */}
        <View style={styles.interestSection}>
          <View style={styles.interestHeader}>
            <Text style={styles.sectionTitle}>
              Interest
            </Text>

            <Pressable
              style={styles.changeButton}
              onPress={handleChange}
            >
              <Text style={styles.changeText}>
                {changing ? '✓ DONE' : '✎ CHANGE'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.interestList}>
            {INTERESTS.filter(
              item =>
                changing || selected.includes(item.name)
            ).map(item => (
              <Pressable
                key={item.name}
                disabled={!changing}
                onPress={() => toggleInterest(item.name)}
                style={[
                  styles.interestChip,
                  {
                    backgroundColor: item.color,
                    opacity: selected.includes(item.name)
                      ? 1
                      : 0.35,
                  },
                ]}
              >
                <Text style={styles.interestText}>
                  {item.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* ACCOUNT MENU */}
      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowMenu(false)}
        >
          <Pressable
            style={styles.menuPanel}
            onPress={event => event.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Account
              </Text>

              <Pressable onPress={() => setShowMenu(false)}>
                <Text style={styles.closeIcon}>×</Text>
              </Pressable>
            </View>

            <View style={styles.activityStats}>
              {[
                [savedCount, 'Saved'],
                [joinedCount, 'Tickets'],
                [unreadCount, 'Alerts'],
              ].map(([count, label]) => (
                <View
                  key={label}
                  style={styles.activityItem}
                >
                  <Text style={styles.activityNumber}>
                    {count}
                  </Text>

                  <Text style={styles.activityLabel}>
                    {label}
                  </Text>
                </View>
              ))}
            </View>

            {MENU_ITEMS.map(item => (
              <Pressable
                key={item.key}
                style={styles.menuRow}
                onPress={() => navigate(item.key)}
              >
                <Text style={styles.menuText}>
                  {item.label}
                </Text>

                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))}

            <Pressable
              style={styles.logoutButton}
              onPress={() => {
                setShowMenu(false);
                onLogout();
              }}
            >
              <Text style={styles.logoutText}>
                Log out
              </Text>
            </Pressable>
          </Pressable>
        </Pressable>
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 30,
  },

  backIcon: {
    fontSize: 26,
    color: '#120D26',
  },

  heading: {
    fontSize: 24,
    fontWeight: '600',
    color: '#120D26',
  },

  menuButton: {
    marginLeft: 'auto',
  },

  moreIcon: {
    fontSize: 25,
    color: '#120D26',
  },

  profileHeader: {
    alignItems: 'center',
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#ECECEF',
  },

  name: {
    color: '#120D26',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 18,
    textAlign: 'center',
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
    fontSize: 13,
    color: '#99979F',
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E6E6EB',
  },

  editButton: {
    width: 155,
    height: 50,
    borderWidth: 1,
    borderColor: BLUE,
    borderRadius: 10,
    marginTop: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  editIcon: {
    fontSize: 24,
    color: BLUE,
  },

  editText: {
    fontSize: 14,
    color: BLUE,
    fontWeight: '500',
  },

  aboutSection: {
    marginTop: 30,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#120D26',
  },

  aboutText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#45434F',
    marginTop: 14,
  },

  readMore: {
    color: BLUE,
    fontWeight: '500',
  },

  interestSection: {
    marginTop: 25,
  },

  interestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  changeButton: {
    backgroundColor: '#F1F2FF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  changeText: {
    fontSize: 11,
    color: BLUE,
    fontWeight: '600',
  },

  interestList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 14,
  },

  interestChip: {
    borderRadius: 22,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },

  interestText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  menuPanel: {
    width: '100%',
    maxWidth: 370,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#120D26',
  },

  closeIcon: {
    fontSize: 30,
    color: '#807D8B',
  },

  activityStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#F6F7FF',
    borderRadius: 12,
    marginBottom: 12,
  },

  activityItem: {
    alignItems: 'center',
  },

  activityNumber: {
    color: BLUE,
    fontSize: 19,
    fontWeight: '600',
  },

  activityLabel: {
    color: '#807D8B',
    fontSize: 12,
    marginTop: 4,
  },

  menuRow: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEF2',
  },

  menuText: {
    fontSize: 14,
    color: '#120D26',
  },

  arrow: {
    color: '#99979F',
    fontSize: 23,
  },

  logoutButton: {
    marginTop: 20,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EF6D7A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutText: {
    color: '#E25565',
    fontWeight: '600',
  },
});

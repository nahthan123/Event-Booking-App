import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { appColor } from '../../constants/appColor';
import { globalStyles } from '../../constants/globalStyles';

type EventsTab = 'UPCOMING' | 'PAST';

interface EventItem {
  id: string;
  date: string;
  title: string;
  location: string;
  image: any;
  bookmarked: boolean;
}

const UPCOMING_EVENTS: EventItem[] = [
  {
    id: '1',
    date: 'Wed, Apr 28 • 5:30 PM',
    title: "Jo Malone London's Mother's Day Presents",
    location: 'Radius Gallery • Santa Cruz, CA',
    image: require('../../assets/images/event_jomalone.png'),
    bookmarked: false,
  },
  {
    id: '2',
    date: 'Sat, May 1 • 2:00 PM',
    title: 'A Virtual Evening of Smooth Jazz',
    location: 'Lot 13 • Oakland, CA',
    image: require('../../assets/images/event_jazz.png'),
    bookmarked: false,
  },
  {
    id: '3',
    date: 'Sat, Apr 24 • 1:30 PM',
    title: "Women's Leadership Conference 2021",
    location: '53 Bush St • San Francisco, CA',
    image: require("../../assets/images/Women's Leadership.png"),
    bookmarked: false,
  },
  {
    id: '4',
    date: 'Fri, Apr 23 • 6:00 PM',
    title: 'International Kids Safe Parents Night Out',
    location: 'Lot 13 • Oakland, CA',
    image: require('../../assets/images/International Kids Safe.png'),
    bookmarked: false,
  },
  {
    id: '5',
    date: 'Mon, Jun 21 • 10:00 PM',
    title: 'Collectivity Plays the Music of Jimi',
    location: 'Longboard Margarita Bar',
    image: require('../../assets/images/event_2.png'),
    bookmarked: false,
  },
  {
    id: '6',
    date: 'Sun, Apr 25 • 10:15 AM',
    title: 'International Gala Music Festival',
    location: '36 Guild Street London, UK',
    image: require('../../assets/images/event_gala.png'),
    bookmarked: false,
  },
];

const EventsScreen = ({ navigation }: any) => {
  const isFocused = useIsFocused();

  const [activeTab, setActiveTab] = useState<EventsTab>('UPCOMING');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState<EventItem[]>(UPCOMING_EVENTS);

  const filteredEvents = useMemo(() => {
    if (activeTab === 'PAST') {
      return [];
    }
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return events;
    }
    return events.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query)
    );
  }, [activeTab, events, searchQuery]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Explore');
    }
  };

  const toggleBookmark = (id: string) => {
    setEvents((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, bookmarked: !item.bookmarked } : item
      )
    );
  };

  const renderEventCard = ({ item }: { item: EventItem }) => (
    <View style={styles.card}>
      <View style={styles.cardImageBox}>
        <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
      </View>

      <View style={styles.cardBody}>
        <View style={styles.cardTopRow}>
          <Text style={styles.cardDate} numberOfLines={1}>
            {item.date}
          </Text>
          <TouchableOpacity
            onPress={() => toggleBookmark(item.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
              size={17}
              color={item.bookmarked ? appColor.red : appColor.grayText}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={styles.cardLocationRow}>
          <Ionicons name="location-sharp" size={14} color="#B0B1BC" />
          <Text style={styles.cardLocation} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyCenter}>
        <Image
          source={require('../../assets/images/empty_events.png')}
          style={styles.emptyIllustration}
          resizeMode="contain"
        />
        <Text style={styles.emptyTitle}>
          {activeTab === 'PAST' ? 'No Past Event' : 'No Upcoming Event'}
        </Text>
        <Text style={styles.emptySubtitle}>
          Lorem ipsum dolor sit amet, consectetur
        </Text>
      </View>

      <TouchableOpacity
        style={[globalStyles.primaryButton, styles.exploreButton]}
        activeOpacity={0.85}
        onPress={() => {
          if (searchQuery) {
            setSearchQuery('');
            setActiveTab('UPCOMING');
          } else {
            navigation.navigate('Explore');
          }
        }}
      >
        <View style={globalStyles.primaryButtonContent}>
          <Text style={globalStyles.primaryButtonText}>EXPLORE EVENTS</Text>
          <View style={globalStyles.arrowIconContainer}>
            <Feather name="arrow-right" size={20} color={appColor.white} />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {isFocused && (
        <StatusBar
          barStyle="dark-content"
          translucent
          backgroundColor="transparent"
        />
      )}

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={handleBack}
            style={styles.iconBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Feather name="arrow-left" size={22} color={appColor.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Events</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => setShowSearch((prev) => !prev)}
            style={styles.iconBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Feather
              name="search"
              size={22}
              color={showSearch ? appColor.primary : appColor.text}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              setActiveTab((prev) => (prev === 'UPCOMING' ? 'PAST' : 'UPCOMING'))
            }
            style={styles.iconBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Feather name="more-vertical" size={21} color={appColor.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Optional Search Input */}
      {showSearch && (
        <View style={styles.searchBarWrap}>
          <Feather name="search" size={18} color={appColor.grayText} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events..."
            placeholderTextColor={appColor.grayText}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Feather name="x" size={18} color={appColor.grayText} />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Segmented Switch: UPCOMING / PAST EVENTS */}
      <View style={styles.segmentContainer}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setActiveTab('UPCOMING')}
          style={[
            styles.segmentTab,
            activeTab === 'UPCOMING' && styles.segmentTabActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              activeTab === 'UPCOMING' && styles.segmentTextActive,
            ]}
          >
            UPCOMING
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setActiveTab('PAST')}
          style={[
            styles.segmentTab,
            activeTab === 'PAST' && styles.segmentTabActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              activeTab === 'PAST' && styles.segmentTextActive,
            ]}
          >
            PAST EVENTS
          </Text>
        </TouchableOpacity>
      </View>

      {/* Event List or Empty State */}
      {filteredEvents.length > 0 ? (
        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          renderItem={renderEventCard}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        renderEmptyState()
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColor.white,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 34,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    marginLeft: 8,
    fontSize: 24,
    fontWeight: '600',
    color: appColor.text,
  },
  searchBarWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 10,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: appColor.text,
    paddingVertical: 0,
  },
  segmentContainer: {
    marginHorizontal: 40,
    marginTop: 6,
    marginBottom: 14,
    height: 45,
    borderRadius: 100,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  segmentTab: {
    flex: 1,
    height: '100%',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentTabActive: {
    backgroundColor: appColor.white,
    shadowColor: appColor.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  segmentText: {
    fontSize: 14,
    color: '#9B9B9B',
    fontWeight: '500',
  },
  segmentTextActive: {
    color: appColor.primary,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 4,
    paddingBottom: Platform.OS === 'ios' ? 114 : 96,
    gap: 14,
  },
  card: {
    height: 106,
    backgroundColor: appColor.white,
    borderRadius: 16,
    padding: 7,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#575C8A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  cardImageBox: {
    width: 79,
    height: 92,
    borderRadius: 10,
    backgroundColor: '#FFCD6C',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardBody: {
    flex: 1,
    marginLeft: 16,
    marginRight: 8,
    height: 88,
    justifyContent: 'space-between',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardDate: {
    flex: 1,
    fontSize: 13,
    color: appColor.primary,
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: appColor.text,
    lineHeight: 20,
  },
  cardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLocation: {
    marginLeft: 5,
    fontSize: 13,
    color: appColor.grayText,
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 36,
    paddingBottom: Platform.OS === 'ios' ? 104 : 84,
  },
  emptyCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyIllustration: {
    width: 202,
    height: 202,
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: appColor.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: appColor.grayText,
    textAlign: 'center',
    paddingHorizontal: 16,
  },
  exploreButton: {
    marginHorizontal: 16,
    marginBottom: 8,
  },
});

export default EventsScreen;

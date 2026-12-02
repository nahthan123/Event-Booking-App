import React, { useMemo, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from '@expo/vector-icons';
import { appColor } from '../../constants/appColor';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = Math.min(327, SCREEN_WIDTH - 48);
const CARD_SPACING = 14;

type CategoryKey = 'Sports' | 'Music' | 'Food' | 'Art';

interface MapEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  category: CategoryKey;
  image: any;
  bookmarked: boolean;
  pinTop: `${number}%`;
  pinLeft: `${number}%`;
}

const CATEGORIES: Array<{
  key: CategoryKey;
  label: string;
  color: string;
  iconType: 'ion' | 'mci';
  iconName: string;
}> = [
  {
    key: 'Sports',
    label: 'Sports',
    color: '#EE544A',
    iconType: 'ion',
    iconName: 'basketball',
  },
  {
    key: 'Music',
    label: 'Music',
    color: '#5669FF',
    iconType: 'ion',
    iconName: 'musical-notes',
  },
  {
    key: 'Food',
    label: 'Food',
    color: '#29D697',
    iconType: 'mci',
    iconName: 'silverware-fork-knife',
  },
  {
    key: 'Art',
    label: 'Art',
    color: '#39C3F2',
    iconType: 'ion',
    iconName: 'color-palette',
  },
];

const INITIAL_EVENTS: MapEvent[] = [
  {
    id: '1',
    title: "Jo Malone London's Mother's Day Presents",
    date: 'Wed, Apr 28 • 5:30 PM',
    location: 'Radius Gallery • Santa Cruz, CA',
    category: 'Food',
    image: require('../../assets/images/event_jomalone.png'),
    bookmarked: true,
    pinTop: '24%',
    pinLeft: '60%',
  },
  {
    id: '2',
    title: 'International Band Music Concert',
    date: 'Fri, Jun 10 • 7:00 PM',
    location: '36 Guild Street London, UK',
    category: 'Music',
    image: require('../../assets/images/event_1.png'),
    bookmarked: false,
    pinTop: '33%',
    pinLeft: '22%',
  },
  {
    id: '3',
    title: "Women's leadership conference",
    date: 'Sat, May 1 • 2:00 PM',
    location: 'Radius Gallery • Santa Cruz, CA',
    category: 'Art',
    image: require("../../assets/images/Women's Leadership.png"),
    bookmarked: true,
    pinTop: '42%',
    pinLeft: '68%',
  },
  {
    id: '4',
    title: 'International kids safe parents night out',
    date: 'Sun, May 2 • 4:00 PM',
    location: 'Radius Gallery • Santa Cruz, CA',
    category: 'Sports',
    image: require('../../assets/images/International Kids Safe.png'),
    bookmarked: false,
    pinTop: '51%',
    pinLeft: '33%',
  },
];

const CATEGORY_COLORS: Record<CategoryKey, string> = {
  Sports: '#EE544A',
  Music: '#6B7AED',
  Food: '#29D697',
  Art: '#39C3F2',
};

const renderCategoryIcon = (category: CategoryKey, size: number, color: string) => {
  switch (category) {
    case 'Sports':
      return <Ionicons name="basketball" size={size} color={color} />;
    case 'Music':
      return <Ionicons name="musical-notes" size={size} color={color} />;
    case 'Food':
      return <MaterialCommunityIcons name="silverware-fork-knife" size={size} color={color} />;
    case 'Art':
      return <Ionicons name="color-palette" size={size} color={color} />;
  }
};

const MapScreen = ({ navigation }: any) => {
  const isFocused = useIsFocused();
  const listRef = useRef<FlatList<MapEvent>>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string>('1');
  const [events, setEvents] = useState<MapEvent[]>(INITIAL_EVENTS);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return events.filter((event) => {
      const matchesCategory = !selectedCategory || event.category === selectedCategory;
      const matchesQuery =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [events, searchQuery, selectedCategory]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Explore');
    }
  };

  const handleSelectPin = (eventId: string) => {
    setSelectedEventId(eventId);
    const index = filteredEvents.findIndex((item) => item.id === eventId);
    if (index >= 0 && listRef.current) {
      listRef.current.scrollToOffset({
        offset: index * (CARD_WIDTH + CARD_SPACING),
        animated: true,
      });
    }
  };

  const handleResetLocation = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedEventId('1');
    if (listRef.current && events.length > 0) {
      listRef.current.scrollToOffset({ offset: 0, animated: true });
    }
  };

  const toggleBookmark = (eventId: string) => {
    setEvents((prev) =>
      prev.map((item) =>
        item.id === eventId ? { ...item, bookmarked: !item.bookmarked } : item
      )
    );
  };

  const renderEventCard = ({ item }: { item: MapEvent }) => {
    const isSelected = item.id === selectedEventId;
    return (
      <TouchableOpacity
        activeOpacity={0.92}
        onPress={() => setSelectedEventId(item.id)}
        style={[styles.eventCard, isSelected && styles.eventCardActive]}
      >
        <View style={styles.cardImageWrap}>
          <Image source={item.image} style={styles.cardImage} resizeMode="cover" />
        </View>

        <View style={styles.cardContent}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardDate} numberOfLines={1}>
              {item.date}
            </Text>
            <TouchableOpacity
              onPress={() => toggleBookmark(item.id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={18}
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
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {isFocused && (
        <StatusBar
          barStyle="dark-content"
          translucent
          backgroundColor="transparent"
        />
      )}

      {/* Map Background */}
      <Image
        source={require('../../assets/images/map_bg.png')}
        style={styles.mapBackground}
        resizeMode="cover"
      />

      {/* Map Markers */}
      {filteredEvents.map((event) => {
        const isSelected = event.id === selectedEventId;
        const pinColor = CATEGORY_COLORS[event.category];
        return (
          <TouchableOpacity
            key={event.id}
            activeOpacity={0.85}
            onPress={() => handleSelectPin(event.id)}
            style={[
              styles.pinWrapper,
              { top: event.pinTop, left: event.pinLeft },
              isSelected && styles.pinWrapperActive,
            ]}
          >
            <View style={[styles.pinBox, isSelected && styles.pinBoxActive]}>
              <View style={[styles.pinInnerBox, { backgroundColor: pinColor }]}>
                {renderCategoryIcon(event.category, 16, appColor.white)}
              </View>
            </View>
            <View style={styles.pinPointer} />
          </TouchableOpacity>
        );
      })}

      {/* Top Search & Categories Overlay */}
      <SafeAreaView style={styles.topOverlay} pointerEvents="box-none">
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backIconBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather name="chevron-left" size={22} color={appColor.text} />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="rgba(97, 102, 121, 0.5)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Feather name="x" size={18} color={appColor.grayText} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={styles.gpsButton}
            activeOpacity={0.85}
            onPress={handleResetLocation}
          >
            <MaterialIcons name="my-location" size={22} color={appColor.primary} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                activeOpacity={0.85}
                onPress={() =>
                  setSelectedCategory((prev) => (prev === cat.key ? null : cat.key))
                }
                style={[styles.categoryPill, isActive && styles.categoryPillActive]}
              >
                {renderCategoryIcon(
                  cat.key,
                  18,
                  isActive ? appColor.white : cat.color
                )}
                <Text
                  style={[
                    styles.categoryLabel,
                    isActive && styles.categoryLabelActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </SafeAreaView>

      {/* Bottom Floating Filter Button + Event Cards */}
      <View style={styles.bottomArea} pointerEvents="box-none">
        <View style={styles.filterBtnRow} pointerEvents="box-none">
          <TouchableOpacity
            style={styles.filterCircleBtn}
            activeOpacity={0.85}
            onPress={() =>
              setSelectedCategory((prev) => {
                if (!prev) return 'Food';
                const idx = CATEGORIES.findIndex((c) => c.key === prev);
                return idx === CATEGORIES.length - 1
                  ? null
                  : CATEGORIES[idx + 1].key;
              })
            }
          >
            <View style={styles.filterInnerCircle}>
              <MaterialIcons name="filter-list" size={20} color={appColor.white} />
            </View>
          </TouchableOpacity>
        </View>

        {filteredEvents.length > 0 ? (
          <FlatList
            ref={listRef}
            data={filteredEvents}
            keyExtractor={(item) => item.id}
            renderItem={renderEventCard}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            contentContainerStyle={styles.carouselContent}
            getItemLayout={(_, index) => ({
              length: CARD_WIDTH + CARD_SPACING,
              offset: (CARD_WIDTH + CARD_SPACING) * index,
              index,
            })}
          />
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No events match your search</Text>
            <TouchableOpacity onPress={handleResetLocation}>
              <Text style={styles.emptyReset}>Reset filter</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  mapBackground: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.72,
  },
  topOverlay: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 8 : 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    height: 51,
    backgroundColor: appColor.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    shadowColor: '#D3D1D8',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 6,
  },
  backIconBtn: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: appColor.text,
    paddingVertical: 0,
  },
  gpsButton: {
    width: 51,
    height: 51,
    borderRadius: 12,
    backgroundColor: appColor.white,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D3D1D8',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 6,
  },
  categoriesContainer: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 6,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: appColor.white,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 10,
    shadowColor: '#ADAFBB',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryPillActive: {
    backgroundColor: appColor.primary,
  },
  categoryLabel: {
    marginLeft: 8,
    fontSize: 15,
    color: '#8A8D9F',
    fontWeight: '400',
  },
  categoryLabelActive: {
    color: appColor.white,
    fontWeight: '500',
  },
  pinWrapper: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinWrapperActive: {
    transform: [{ scale: 1.12 }],
    zIndex: 5,
  },
  pinBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: appColor.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#493E83',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 6,
  },
  pinBoxActive: {
    borderWidth: 1.5,
    borderColor: appColor.primary,
  },
  pinInnerBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinPointer: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: appColor.white,
    marginTop: -1,
  },
  bottomArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: Platform.OS === 'ios' ? 104 : 84,
  },
  filterBtnRow: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    marginBottom: 18,
  },
  filterCircleBtn: {
    width: 51,
    height: 51,
    borderRadius: 25.5,
    backgroundColor: appColor.white,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D3D1D8',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 6,
  },
  filterInnerCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: appColor.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselContent: {
    paddingHorizontal: 24,
  },
  eventCard: {
    width: CARD_WIDTH,
    height: 106,
    backgroundColor: appColor.white,
    borderRadius: 16,
    padding: 8,
    marginRight: CARD_SPACING,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#493E83',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 6,
  },
  eventCardActive: {
    borderWidth: 1,
    borderColor: 'rgba(86, 105, 255, 0.28)',
  },
  cardImageWrap: {
    width: 79,
    height: 90,
    borderRadius: 10,
    backgroundColor: '#FFCD6C',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardContent: {
    flex: 1,
    marginLeft: 14,
    marginRight: 6,
    height: 86,
    justifyContent: 'space-between',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardDate: {
    fontSize: 13,
    color: appColor.primary,
    fontWeight: '400',
    flex: 1,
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
  emptyCard: {
    marginHorizontal: 24,
    height: 88,
    backgroundColor: appColor.white,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#493E83',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 5,
  },
  emptyTitle: {
    fontSize: 14,
    color: appColor.text,
    fontWeight: '500',
    marginBottom: 6,
  },
  emptyReset: {
    fontSize: 13,
    color: appColor.primary,
    fontWeight: '600',
  },
});

export default MapScreen;

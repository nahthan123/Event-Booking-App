import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView, ScrollView, Dimensions, StatusBar, TextInput } from 'react-native';

import { appColor } from '../../constants/appColor';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5669FF" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => navigation.openDrawer()}>
              <Feather name="menu" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            
            <View style={styles.locationContainer}>
              <Text style={styles.locationLabel}>Current Location <Feather name="chevron-down" size={14} color="#FFFFFF" /></Text>
              <Text style={styles.locationText}>New York, USA</Text>
            </View>
            
            <TouchableOpacity style={styles.notificationBtn}>
              <Feather name="bell" size={20} color="#FFFFFF" />
              <View style={styles.badgeDot} />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={styles.searchRow}>
            <View style={styles.searchInputContainer}>
              <Feather name="search" size={20} color="#FFFFFF" style={{ marginLeft: 16 }} />
              <TextInput 
                style={styles.searchInput}
                placeholder="| Search..."
                placeholderTextColor="rgba(255, 255, 255, 0.5)"
              />
            </View>
            <TouchableOpacity style={styles.filterBtn}>
              <Ionicons name="options-outline" size={20} color="#FFFFFF" />
              <Text style={styles.filterText}>Filters</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoriesWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
            <TouchableOpacity style={styles.categoryPill}><Image source={require('../../assets/images/sport.png')} style={styles.categoryIcon} resizeMode='contain' /></TouchableOpacity>
            <TouchableOpacity style={styles.categoryPill}><Image source={require('../../assets/images/music.png')} style={styles.categoryIcon} resizeMode='contain' /></TouchableOpacity>
            <TouchableOpacity style={styles.categoryPill}><Image source={require('../../assets/images/food.png')} style={styles.categoryIcon} resizeMode='contain' /></TouchableOpacity>
            <TouchableOpacity style={styles.categoryPill}><Image source={require('../../assets/images/art.png')} style={styles.categoryIcon} resizeMode='contain' /></TouchableOpacity>
          </ScrollView>
        </View>

        {/* Upcoming Events */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Events')}>
            <Text style={styles.seeAllText}>See All <Feather name="chevron-right" size={14} /></Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {/* Card 1 */}
          <View style={styles.eventCard}>
            <View style={styles.eventImageContainer}>
              <Image source={require('../../assets/images/event_1.png')} style={styles.eventImage} resizeMode="cover" />
              <View style={styles.dateBadge}>
                <Text style={styles.dateBadgeDay}>10</Text>
                <Text style={styles.dateBadgeMonth}>JUNE</Text>
              </View>
              <View style={styles.bookmarkBadge}>
                <Ionicons name="bookmark" size={16} color="#F0635A" />
              </View>
            </View>
            <Text style={styles.eventTitle} numberOfLines={1}>International Band Mu...</Text>
            
            {/* Avatars & Going */}
            <View style={styles.goingContainer}>
              <View style={styles.avatars}>
                    <Image source={require('../../assets/images/3people.png')} style={{width: 130, height: 36, marginLeft: -8, resizeMode: 'contain'}} />
                  </View>
              
            </View>

            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={16} color="#747688" />
              <Text style={styles.locationDesc} numberOfLines={1}>36 Guild Street London, UK</Text>
            </View>
          </View>

          {/* Card 2 */}
          <View style={styles.eventCard}>
            <View style={styles.eventImageContainer}>
              <Image source={require('../../assets/images/event_2.png')} style={styles.eventImage} resizeMode="cover" />
              <View style={styles.dateBadge}>
                <Text style={styles.dateBadgeDay}>10</Text>
                <Text style={styles.dateBadgeMonth}>JUNE</Text>
              </View>
              <View style={styles.bookmarkBadge}>
                <Ionicons name="bookmark-outline" size={16} color="#F0635A" />
              </View>
            </View>
            <Text style={styles.eventTitle} numberOfLines={1}>Jo Malone London's Mo...</Text>
            
            {/* Avatars & Going */}
            <View style={styles.goingContainer}>
              <View style={styles.avatars}>
                    <Image source={require('../../assets/images/3people.png')} style={{width: 130, height: 36, marginLeft: -8, resizeMode: 'contain'}} />
                  </View>
              
            </View>

            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={16} color="#747688" />
              <Text style={styles.locationDesc} numberOfLines={1}>Radius Gallery - Santa Cruz, CA</Text>
            </View>
          </View>
        </ScrollView>

        {/* Invite Banner */}
        <View style={styles.inviteBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.inviteTitle}>Invite your friends</Text>
            <Text style={styles.inviteDesc}>Get $20 for ticket</Text>
            <TouchableOpacity style={styles.inviteButton}>
              <Text style={styles.inviteButtonText}>INVITE</Text>
            </TouchableOpacity>
          </View>
          <Image source={require('../../assets/images/invite_logo.png')} style={styles.inviteImage} resizeMode="contain" />
        </View>

        {/* Nearby You */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Events')}>
            <Text style={styles.seeAllText}>See All <Feather name="chevron-right" size={14} /></Text>
          </TouchableOpacity>
        </View>

        <View style={styles.nearbyContainer}>
          {/* List Item 1 */}
          <View style={styles.nearbyCard}>
            <Image source={require('../../assets/images/Women\'s Leadership.png')} style={styles.nearbyImg} />
            <View style={styles.nearbyContent}>
              <Text style={styles.nearbyDate}>1ST MAY - SAT - 2:00 PM</Text>
              <Text style={styles.nearbyTitle} numberOfLines={2}>Women's leadership conference</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location-sharp" size={14} color="#747688" />
                <Text style={styles.locationDesc} numberOfLines={1}>Radius Gallery - Santa Cruz</Text>
              </View>
            </View>
            <Ionicons name="bookmark" size={18} color="#F0635A" style={styles.nearbyBookmark} />
          </View>

          {/* List Item 2 */}
          <View style={styles.nearbyCard}>
            <Image source={require('../../assets/images/International Kids Safe.png')} style={styles.nearbyImg} />
            <View style={styles.nearbyContent}>
              <Text style={styles.nearbyDate}>1ST MAY - SAT - 2:00 PM</Text>
              <Text style={styles.nearbyTitle} numberOfLines={2}>International kids safe parents night out</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location-sharp" size={14} color="#747688" />
                <Text style={styles.locationDesc} numberOfLines={1}>Radius Gallery - Santa Cruz</Text>
              </View>
            </View>
            <Ionicons name="bookmark-outline" size={18} color="#747688" style={styles.nearbyBookmark} />
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFC',
  },
  header: {
    backgroundColor: appColor.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingTop: 50,
    paddingBottom: 40,
    paddingHorizontal: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  locationContainer: {
    alignItems: 'center',
  },
  locationLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginBottom: 4,
  },
  locationText: {
    color: appColor.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  notificationBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    backgroundColor: '#02E9FE',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: appColor.primary,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    // Not using rgba for input background? The design uses a dark blue outline or semi-transparent.
    // Let's use no background, just the | line in placeholder and a white line? No, it looks like a subtle white text with a search icon.
  },
  searchInput: {
    flex: 1,
    color: appColor.white,
    fontSize: 20,
    marginLeft: 10,
    paddingVertical: 10,
  },
  filterBtn: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  filterText: {
    color: appColor.white,
    marginLeft: 6,
    fontSize: 12,
  },
  categoriesWrapper: {
    marginTop: -20, // Overlap the header
    marginBottom: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
  },
  categoryPill: { marginRight: 8 },
  categoryIcon: { width: 115, height: 63, transform: [{ scale: 1.5 }] },
  categoryText: {
    color: appColor.white,
    fontSize: 15,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: appColor.text,
  },
  seeAllText: {
    fontSize: 14,
    color: appColor.grayText,
  },
  horizontalScroll: {
    paddingHorizontal: 24,
  },
  eventCard: {
    width: 230,
    backgroundColor: appColor.white,
    borderRadius: 18,
    padding: 10,
    marginRight: 16,
    elevation: 3,
    shadowColor: appColor.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  eventImageContainer: {
    width: '100%',
    height: 130,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  eventImage: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  dateBadgeDay: {
    fontSize: 16,
    fontWeight: 'bold',
    color: appColor.red,
  },
  dateBadgeMonth: {
    fontSize: 10,
    color: appColor.red,
  },
  bookmarkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: appColor.black,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  goingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginBottom: 10,
  },
  avatars: {
    flexDirection: 'row',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: appColor.white,
  },
  goingText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#3F38DD',
    fontWeight: '600',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  locationDesc: {
    marginLeft: 4,
    fontSize: 13,
    color: appColor.grayText,
    flex: 1,
  },
  inviteBanner: {
    marginHorizontal: 24,
    marginTop: 30,
    marginBottom: 20,
    backgroundColor: appColor.cyanBg,
    borderRadius: 12,
    paddingLeft: 20,
    height: 140,
    justifyContent: 'center',
    overflow: 'visible',
  },
  inviteTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: appColor.text,
    marginBottom: 8,
  },
  inviteDesc: {
    fontSize: 13,
    color: '#484D70',
    marginBottom: 14,
  },
  inviteButton: {
    backgroundColor: appColor.cyan,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  inviteButtonText: {
    color: appColor.white,
    fontWeight: 'bold',
    fontSize: 13,
    letterSpacing: 1,
  },
  inviteImage: {
    width: 220,
    height: 220,
    position: 'absolute',
    right: -20,
    top: -40,
    transform: [{ scale: 1.8 }],
    resizeMode: 'contain',
  },
  nearbyContainer: {
    paddingHorizontal: 24,
  },
  nearbyCard: {
    flexDirection: 'row',
    backgroundColor: appColor.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    elevation: 2,
    shadowColor: appColor.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    alignItems: 'center',
  },
  nearbyImg: {
    width: 80,
    height: 120,
    borderRadius: 10,
  },
  nearbyContent: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  nearbyDate: {
    fontSize: 12,
    color: appColor.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  nearbyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: appColor.text,
    marginBottom: 8,
  },
  nearbyBookmark: {
    padding: 10,
  },
});

export default HomeScreen;











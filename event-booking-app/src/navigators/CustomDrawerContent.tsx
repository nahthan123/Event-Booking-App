import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

const CustomDrawerContent = (props: any) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 40 }}>
        
        {/* User Profile */}
        <View style={styles.profileContainer}>
          <Image source={require('../assets/images/ashfak_sayem.png')} style={styles.profileImage} />
          <Text style={styles.profileName}>Ashfak Sayem</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              props.navigation.closeDrawer();
              props.navigation.navigate('TabNavigator', { screen: 'Profile' });
            }}
          >
            <Feather name="user" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>My Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="chatbubble-outline" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Message</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              props.navigation.closeDrawer();
              props.navigation.navigate('TabNavigator', { screen: 'Events' });
            }}
          >
            <Feather name="calendar" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Calendar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Feather name="bookmark" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Bookmark</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="email-outline" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Contact Us</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Feather name="settings" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Feather name="help-circle" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Helps & FAQs</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { marginTop: 20 }]} onPress={() => props.navigation.replace('LoginScreen')}>
            <Feather name="log-out" size={22} color="#747688" style={styles.menuIcon} />
            <Text style={styles.menuText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      {/* Upgrade Pro Button */}
      <View style={styles.footerContainer}>
        <TouchableOpacity style={styles.upgradeButton}>
          <MaterialCommunityIcons name="crown" size={20} color="#00F8FF" style={{ marginRight: 8 }} />
          <Text style={styles.upgradeText}>Upgrade Pro</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    paddingLeft: 20,
    marginBottom: 40,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 12,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  menuContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  menuIcon: {
    width: 30,
  },
  menuText: {
    fontSize: 16,
    color: '#120D26',
    flex: 1,
  },
  badge: {
    backgroundColor: '#FF8A00',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  footerContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  upgradeButton: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 248, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    width: '60%',
  },
  upgradeText: {
    color: '#00F8FF',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CustomDrawerContent;

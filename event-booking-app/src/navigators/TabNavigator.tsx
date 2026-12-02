import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';

import { appColor } from '../constants/appColor';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen, EventsScreen, MapScreen, ProfileScreen } from '../screens';

const Tab = createBottomTabNavigator();

const EmptyScreen = () => <View style={{ flex: 1, backgroundColor: '#FFF' }} />;

const CustomTabBarButton = ({ children, onPress }: any) => (
  <TouchableOpacity
    style={{
      top: -20,
      justifyContent: 'center',
      alignItems: 'center',
    }}
    onPress={onPress}
  >
    <View style={{
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: appColor.primary,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 5,
      shadowColor: appColor.primary,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
    }}>
      <View style={{
        width: 18,
        height: 18,
        backgroundColor: '#FFF',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Text style={{ color: appColor.primary, fontSize: 16, fontWeight: 'bold', marginTop: Platform.OS === 'ios' ? -1 : -3 }}>+</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      id={undefined}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: appColor.white,
          height: Platform.OS === 'ios' ? 90 : 70,
          paddingBottom: Platform.OS === 'ios' ? 20 : 10,
          borderTopWidth: 0,
          shadowColor: appColor.black,
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 15,
          elevation: 20,
        },
        tabBarActiveTintColor: appColor.primary,
        tabBarInactiveTintColor: '#D4D4D4',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        }
      }}
    >
      <Tab.Screen 
        name='Explore' 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="compass" size={24} color={color} />
        }}
      />
      <Tab.Screen 
        name='Events' 
        component={EventsScreen} 
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="calendar" size={24} color={color} />
        }}
      />
      <Tab.Screen 
        name='Add' 
        component={EmptyScreen} 
        options={{
          tabBarShowLabel: false,
          tabBarIcon: () => null,
          tabBarButton: (props) => <CustomTabBarButton {...props} />
        }}
      />
      <Tab.Screen 
        name='Map' 
        component={MapScreen} 
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="location" size={24} color={color} />
        }}
      />
      <Tab.Screen 
        name='Profile' 
        component={ProfileScreen} 
        options={{
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

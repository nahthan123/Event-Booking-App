import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import CustomDrawerContent from './CustomDrawerContent';

const Drawer = createDrawerNavigator();

const Mainnavigator = () => {
  return (
    <Drawer.Navigator 
      id={undefined}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ 
        headerShown: false,
        drawerStyle: {
          width: '75%',
        }
      }}
    >
      <Drawer.Screen name='TabNavigator' component={TabNavigator} />
    </Drawer.Navigator>
  );
};

export default Mainnavigator;

import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { CartStackParamList, CatalogFlowParamList, HomeStackParamList, MainTabParamList, ProfileStackParamList } from './types';
import { HomeScreen } from '@features/home/screens/HomeScreen';
import { ProductListScreen } from '@features/catalog/screens/ProductListScreen';
import { ConfiguratorScreen } from '@features/configurator/ui/screens/ConfiguratorScreen';
import { CartScreen } from '@features/cart/screens/CartScreen';
import { ProfileScreen } from '@features/profile/screens/ProfileScreen';
import { tokens } from '@shared/ui/tokens';
import { ru } from '@shared/i18n/ru';

const stackScreenOptions = {
  headerStyle: { backgroundColor: tokens.colors.surface },
  headerTintColor: tokens.colors.text,
  headerShadowVisible: false,
  headerTitleStyle: {
    fontFamily: 'Roboto_700Bold',
    fontWeight: '400' as const,
    color: tokens.colors.text,
  },
  contentStyle: { backgroundColor: tokens.colors.bg },
};

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={stackScreenOptions}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen name="Catalog" component={ProductListScreen} options={{ title: ru.nav.catalog }} />
      <HomeStack.Screen name="Configurator" component={ConfiguratorScreen} options={{ headerShown: false }} />
    </HomeStack.Navigator>
  );
}

const ConstructorStack = createNativeStackNavigator<CatalogFlowParamList>();
function ConstructorStackNavigator() {
  return (
    <ConstructorStack.Navigator initialRouteName="Configurator" screenOptions={stackScreenOptions}>
      <ConstructorStack.Screen
        name="Configurator"
        component={ConfiguratorScreen}
        initialParams={{ productId: 'cake_01' }}
        options={{ headerShown: false }}
      />
      <ConstructorStack.Screen name="Catalog" component={ProductListScreen} options={{ title: ru.nav.catalog }} />
    </ConstructorStack.Navigator>
  );
}

const CartStackNav = createNativeStackNavigator<CartStackParamList>();
function CartStackNavigator() {
  return (
    <CartStackNav.Navigator screenOptions={stackScreenOptions}>
      <CartStackNav.Screen name="CartMain" options={{ title: ru.nav.cart }}>
        {(props) => <CartScreen {...props} />}
      </CartStackNav.Screen>
    </CartStackNav.Navigator>
  );
}

const ProfileStackNav = createNativeStackNavigator<ProfileStackParamList>();
function ProfileStackNavigator() {
  return (
    <ProfileStackNav.Navigator screenOptions={stackScreenOptions}>
      <ProfileStackNav.Screen name="Profile" component={ProfileScreen} options={{ title: ru.nav.profile }} />
    </ProfileStackNav.Navigator>
  );
}

const Tab = createBottomTabNavigator<MainTabParamList>();

function tabIconName(routeName: keyof MainTabParamList, focused: boolean): keyof typeof Ionicons.glyphMap {
  switch (routeName) {
    case 'Home':
      return focused ? 'home' : 'home-outline';
    case 'Constructor':
      return focused ? 'color-palette' : 'color-palette-outline';
    case 'Cart':
      return focused ? 'cart' : 'cart-outline';
    case 'Profile':
      return focused ? 'person' : 'person-outline';
    default:
      return 'ellipse-outline';
  }
}

export function RootNavigator() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = 56 + (Platform.OS === 'ios' ? insets.bottom : Math.max(insets.bottom, 8));

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tokens.colors.tabBarActive,
        tabBarInactiveTintColor: tokens.colors.tabBarInactive,
        tabBarStyle: {
          backgroundColor: tokens.colors.tabBar,
          borderTopWidth: 0,
          height: tabBarHeight,
          paddingBottom: Platform.OS === 'ios' ? insets.bottom : Math.max(insets.bottom, 8),
          paddingTop: 6,
          ...Platform.select({
            ios: {
              shadowColor: '#000000',
              shadowOffset: { width: 0, height: -6 },
              shadowOpacity: 0.18,
              shadowRadius: 14,
            },
            android: {
              elevation: 18,
            },
            default: {},
          }),
        },
        tabBarLabelStyle: {
          fontFamily: 'Roboto_500Medium',
          fontSize: 11,
          letterSpacing: 0.25,
          marginBottom: 2,
        },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={tabIconName(route.name as keyof MainTabParamList, focused)} size={size + 1} color={color} />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ title: ru.nav.tabHome, tabBarLabel: ru.nav.tabHome }}
      />
      <Tab.Screen
        name="Constructor"
        component={ConstructorStackNavigator}
        options={{ title: ru.nav.tabConstructor, tabBarLabel: ru.nav.tabConstructor }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackNavigator}
        options={{ title: ru.nav.tabCart, tabBarLabel: ru.nav.tabCart }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{ title: ru.nav.tabProfile, tabBarLabel: ru.nav.tabProfile }}
      />
    </Tab.Navigator>
  );
}

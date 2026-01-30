import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, Platform, Image, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/theme';
import { useSettings } from '../../src/contexts/SettingsContext';

// Import the crest image
const crestImage = require('../../assets/crest.png');

// Yellow color for test portal
const TEST_PORTAL_COLOR = '#FFD700';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const { portalSettings, isLoading } = useSettings();

  if (isLoading) {
    return null; // Or a loading spinner
  }

  return (
    <View style={styles.container}>
      {/* Custom Header with Crest - Compact in landscape */}
      <View style={[styles.header, { paddingTop: insets.top }, isLandscape && styles.headerLandscape]}>
        <View style={[styles.headerContent, isLandscape && styles.headerContentLandscape]}>
          <Image
            source={crestImage}
            style={[styles.crestImage, isLandscape && styles.crestImageLandscape]}
            resizeMode="contain"
          />
          <View style={styles.headerTextContainer}>
            <Text style={[styles.greekLetters, isLandscape && styles.greekLettersLandscape]}>ΦΒΣ</Text>
            {!isLandscape && (
              <>
                <Text style={styles.headerTitle}>PHI BETA SIGMA</Text>
                <Text style={styles.headerSubtitle}>FRATERNITY, INC.</Text>
              </>
            )}
          </View>
        </View>
      </View>

      {/* Tabs */}
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.royalBlue,
          tabBarInactiveTintColor: Colors.tabBarInactive,
          tabBarStyle: {
            backgroundColor: Colors.tabBarBackground,
            borderTopColor: Colors.border,
            borderTopWidth: 1,
            paddingTop: 4,
            height: isLandscape ? 50 : (Platform.OS === 'ios' ? 88 : 60),
            paddingBottom: isLandscape ? 4 : (Platform.OS === 'ios' ? insets.bottom : 8),
          },
          tabBarLabelStyle: {
            fontSize: isLandscape ? 9 : 11,
            fontWeight: '600',
          },
          tabBarIconStyle: {
            marginBottom: isLandscape ? -2 : 0,
          },
        }}
      >
        {portalSettings.international && (
          <Tabs.Screen
            name="index"
            options={{
              title: 'International',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="globe-outline" size={isLandscape ? size - 4 : size} color={color} />
              ),
            }}
          />
        )}
        {portalSettings.member && (
          <Tabs.Screen
            name="member"
            options={{
              title: 'Member',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="person-outline" size={isLandscape ? size - 4 : size} color={color} />
              ),
            }}
          />
        )}
        {portalSettings.chapter && (
          <Tabs.Screen
            name="chapter"
            options={{
              title: 'Chapter',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="people-outline" size={isLandscape ? size - 4 : size} color={color} />
              ),
            }}
          />
        )}
        {portalSettings.memberTest && (
          <Tabs.Screen
            name="test"
            options={{
              title: 'Test',
              tabBarIcon: ({ focused, size }) => (
                <Ionicons
                  name={focused ? "person" : "person-outline"}
                  size={isLandscape ? size - 4 : size}
                  color={TEST_PORTAL_COLOR}
                />
              ),
              tabBarActiveTintColor: TEST_PORTAL_COLOR,
            }}
          />
        )}
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="cog-outline" size={isLandscape ? size - 4 : size} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pureWhite,
  },
  header: {
    backgroundColor: Colors.royalBlue,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  headerLandscape: {
    // Compact header in landscape
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  headerContentLandscape: {
    paddingVertical: 6,
  },
  crestImage: {
    width: 50,
    height: 50,
    marginRight: 12,
  },
  crestImageLandscape: {
    width: 32,
    height: 32,
    marginRight: 8,
  },
  headerTextContainer: {
    flex: 1,
  },
  greekLetters: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.pureWhite,
    marginBottom: 2,
  },
  greekLettersLandscape: {
    fontSize: 16,
    marginBottom: 0,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.pureWhite,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 11,
    color: Colors.pureWhite,
    opacity: 0.9,
    letterSpacing: 0.5,
  },
});

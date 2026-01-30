import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, Platform, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/theme';

// Import the crest image
const crestImage = require('../../assets/crest.png');

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Custom Header with Crest */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.headerContent}>
          <Image source={crestImage} style={styles.crestImage} resizeMode="contain" />
          <View style={styles.headerTextContainer}>
            <Text style={styles.greekLetters}>ΦΒΣ</Text>
            <Text style={styles.headerTitle}>PHI BETA SIGMA</Text>
            <Text style={styles.headerSubtitle}>FRATERNITY, INC.</Text>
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
            height: Platform.OS === 'ios' ? 88 : 60,
            paddingBottom: Platform.OS === 'ios' ? insets.bottom : 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'International',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="globe-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="member"
          options={{
            title: 'Member',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="chapter"
          options={{
            title: 'Chapter',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people-outline" size={size} color={color} />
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  crestImage: {
    width: 50,
    height: 50,
    marginRight: 12,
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

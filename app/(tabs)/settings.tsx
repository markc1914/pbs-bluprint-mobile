import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSettings, PortalSettings } from '../../src/contexts/SettingsContext';
import { Colors, Portals } from '../../src/constants/theme';

interface PortalToggleProps {
  portalKey: keyof PortalSettings;
  name: string;
  description: string;
  icon: string;
  isEnabled: boolean;
  onToggle: () => void;
}

function PortalToggle({ name, description, icon, isEnabled, onToggle }: PortalToggleProps) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleInfo}>
        <Ionicons
          name={icon as any}
          size={24}
          color={isEnabled ? Colors.royalBlue : Colors.coolGray}
        />
        <View style={styles.toggleText}>
          <Text style={[styles.toggleName, !isEnabled && styles.disabledText]}>
            {name}
          </Text>
          <Text style={[styles.toggleDescription, !isEnabled && styles.disabledText]}>
            {description}
          </Text>
        </View>
      </View>
      <Switch
        value={isEnabled}
        onValueChange={onToggle}
        trackColor={{ false: Colors.coolGray, true: Colors.royalBlue }}
        thumbColor={Colors.pureWhite}
        ios_backgroundColor={Colors.coolGray}
      />
    </View>
  );
}

export default function SettingsScreen() {
  const { portalSettings, togglePortal } = useSettings();

  const portals = [
    { key: 'international' as keyof PortalSettings, ...Portals.international, icon: 'globe-outline' },
    { key: 'member' as keyof PortalSettings, ...Portals.member, icon: 'person-outline' },
    { key: 'chapter' as keyof PortalSettings, ...Portals.chapter, icon: 'people-outline' },
    { key: 'memberTest' as keyof PortalSettings, ...Portals.memberTest, icon: 'construct-outline' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Portal Toggles Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Portal Visibility</Text>
        <Text style={styles.sectionSubtitle}>
          Toggle which portals appear in the tab bar
        </Text>
        <View style={styles.card}>
          {portals.map((portal, index) => (
            <React.Fragment key={portal.key}>
              <PortalToggle
                portalKey={portal.key}
                name={portal.name}
                description={portal.description}
                icon={portal.icon}
                isEnabled={portalSettings[portal.key]}
                onToggle={() => togglePortal(portal.key)}
              />
              {index < portals.length - 1 && <View style={styles.separator} />}
            </React.Fragment>
          ))}
        </View>
      </View>

      {/* Login Info Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Login Sessions</Text>
        <Text style={styles.sectionSubtitle}>
          Your login sessions are automatically saved
        </Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.infoText}>
              Cookies and sessions are persisted across app restarts
            </Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.infoRow}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.infoText}>
              Login once and stay signed in to each portal
            </Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.infoRow}>
            <Ionicons name="shield-checkmark" size={20} color={Colors.royalBlue} />
            <Text style={styles.infoText}>
              Credentials stored securely on device
            </Text>
          </View>
        </View>
      </View>

      {/* App Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>App Name</Text>
            <Text style={styles.aboutValue}>PBS Bluprint</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Organization</Text>
            <Text style={styles.aboutValue}>Phi Beta Sigma Fraternity, Inc.</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>ΦΒΣ</Text>
        <Text style={styles.footerSubtext}>Culture For Service and Service For Humanity</Text>
        <Text style={styles.footerSubtext}>Founded January 9, 1914</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.textLight,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Colors.pureWhite,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  toggleText: {
    marginLeft: 12,
    flex: 1,
  },
  toggleName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  toggleDescription: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 2,
  },
  disabledText: {
    color: Colors.coolGray,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  infoText: {
    fontSize: 14,
    color: Colors.text,
    marginLeft: 12,
    flex: 1,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  aboutLabel: {
    fontSize: 14,
    color: Colors.textLight,
  },
  aboutValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.royalBlue,
  },
  footerSubtext: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 4,
  },
});

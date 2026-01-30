import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SETTINGS_KEY = '@pbs_bluprint_settings';

export interface PortalSettings {
  international: boolean;
  member: boolean;
  chapter: boolean;
  memberTest: boolean;
}

interface SettingsContextType {
  portalSettings: PortalSettings;
  togglePortal: (portal: keyof PortalSettings) => void;
  isLoading: boolean;
}

const defaultSettings: PortalSettings = {
  international: true,
  member: true,
  chapter: true,
  memberTest: true,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [portalSettings, setPortalSettings] = useState<PortalSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings from storage on mount
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const stored = await AsyncStorage.getItem(SETTINGS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPortalSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSettings = async (newSettings: PortalSettings) => {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const togglePortal = (portal: keyof PortalSettings) => {
    const newSettings = {
      ...portalSettings,
      [portal]: !portalSettings[portal],
    };
    setPortalSettings(newSettings);
    saveSettings(newSettings);
  };

  return (
    <SettingsContext.Provider value={{ portalSettings, togglePortal, isLoading }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}


import { UserProfile } from '../types';

const STORAGE_KEY = 'wsr_user_profile';

const DEFAULT_PROFILE: UserProfile = {
  id: 'guest',
  name: 'Trader',
  language: 'EN',
  userMode: 'pro',
  layout: {
    showTicker: true,
    showNews: true,
    showGainers: true,
    showSectorMap: true,
    showFactors: true,
  },
  tradingPreferences: {
    defaultQuantity: 100,
    autoConfirmOrders: false,
    defaultTimeframe: '1D',
  },
};

export const userService = {
  getProfile: (): UserProfile => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error('Failed to load user profile', e);
    }
    return DEFAULT_PROFILE;
  },

  saveProfile: (profile: UserProfile): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save user profile', e);
    }
  },

  updateSettings: (partial: Partial<UserProfile>): UserProfile => {
    const current = userService.getProfile();
    const updated = { ...current, ...partial };
    userService.saveProfile(updated);
    return updated;
  },
  
  resetProfile: (): UserProfile => {
      userService.saveProfile(DEFAULT_PROFILE);
      return DEFAULT_PROFILE;
  }
};
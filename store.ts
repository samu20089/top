// Simple in-memory store for onboarding flow.
type Listener = () => void;

export type OnboardingState = {
  countryCode: string;
  countryFlag: string;
  dialCode: string;
  phone: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUri: string | null;
  paymentMethod: 'card' | 'apple' | null;
  cardLast4: string;
};

const state: OnboardingState = {
  countryCode: 'IT',
  countryFlag: '🇮🇹',
  dialCode: '+39',
  phone: '',
  firstName: '',
  lastName: '',
  email: '',
  avatarUri: null,
  paymentMethod: null,
  cardLast4: '',
};

const listeners = new Set<Listener>();

export const Store = {
  get: () => state,
  set(patch: Partial<OnboardingState>) {
    Object.assign(state, patch);
    listeners.forEach((l) => l());
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

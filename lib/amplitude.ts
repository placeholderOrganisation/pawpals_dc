import * as amplitude from '@amplitude/analytics-browser';

// Initialize Amplitude
export const initAmplitude = () => {
  const apiKey = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  
  if (!apiKey) {
    console.warn('Amplitude API key not found. Analytics will not be tracked.');
    return;
  }

  amplitude.init(apiKey, undefined, {
    defaultTracking: {
      pageViews: true,
      sessions: true,
      formInteractions: false, // We'll handle forms manually
      fileDownloads: false,
    },
  });
};

// Track custom events
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  try {
    amplitude.track(eventName, properties);
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};

// Identify user (call when you have user info)
export const identifyUser = (userId: string, properties?: Record<string, any>) => {
  try {
    amplitude.setUserId(userId);
    if (properties) {
      const identify = new amplitude.Identify();
      Object.entries(properties).forEach(([key, value]) => {
        identify.set(key, value);
      });
      amplitude.identify(identify);
    }
  } catch (error) {
    console.error('Error identifying user:', error);
  }
};

// Set user properties without identifying
export const setUserProperties = (properties: Record<string, any>) => {
  try {
    const identify = new amplitude.Identify();
    Object.entries(properties).forEach(([key, value]) => {
      identify.set(key, value);
    });
    amplitude.identify(identify);
  } catch (error) {
    console.error('Error setting user properties:', error);
  }
};

// Track page view manually (if needed)
export const trackPageView = (pageName: string, properties?: Record<string, any>) => {
  trackEvent('Page View', {
    page_name: pageName,
    ...properties,
  });
};

// Predefined events for the dog daycare landing page
export const DogDaycareEvents = {
  // Waitlist events
  WAITLIST_FORM_VIEWED: 'Waitlist Form Viewed',
  WAITLIST_FORM_STARTED: 'Waitlist Form Started',
  WAITLIST_FORM_SUBMITTED: 'Waitlist Form Submitted',
  WAITLIST_FORM_ERROR: 'Waitlist Form Error',
  
  // Navigation events
  HERO_CTA_CLICKED: 'Hero CTA Clicked',
  NAVIGATION_CLICKED: 'Navigation Clicked',
  
  // Feature exploration
  FEATURE_VIEWED: 'Feature Viewed',
  FEATURE_CLICKED: 'Feature Clicked',
  
  // Contact & engagement
  PHONE_NUMBER_CLICKED: 'Phone Number Clicked',
  EMAIL_CLICKED: 'Email Clicked',
  SOCIAL_MEDIA_CLICKED: 'Social Media Clicked',
} as const;
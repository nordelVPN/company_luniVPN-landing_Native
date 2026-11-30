const plans = [
  {
    planId: 'trial',
    displayName: 'Trial',
    subtitle: '',
    durationLabel: '7 days',
    billingPeriod: '7 days',
    priceMinor: 0,
    priceDisplay: '€0',
    currency: 'EUR',
    deviceLimit: 5,
    featured: false,
    features: ['5 devices'],
    featureItems: [{ icon: 'devices', text: '5 devices' }],
    available: false
  },
  {
    planId: 'basic',
    displayName: 'Basic',
    subtitle: '',
    durationLabel: '1 month',
    billingPeriod: '1 month',
    priceMinor: 700,
    priceDisplay: '€7',
    currency: 'EUR',
    deviceLimit: 5,
    featured: false,
    features: ['5 devices'],
    featureItems: [{ icon: 'devices', text: '5 devices' }],
    available: false
  },
  {
    planId: 'quarterly',
    displayName: '3 Months',
    subtitle: '€5 per month',
    durationLabel: '3 months',
    billingPeriod: '3 months',
    priceMinor: 1500,
    priceDisplay: '€15',
    currency: 'EUR',
    deviceLimit: 5,
    featured: false,
    features: ['5 devices'],
    featureItems: [{ icon: 'devices', text: '5 devices' }],
    available: false
  },
  {
    planId: 'complete',
    displayName: 'Complete',
    subtitle: '€4.58 per month',
    durationLabel: '12 months',
    billingPeriod: '12 months',
    priceMinor: 5500,
    priceDisplay: '€55',
    currency: 'EUR',
    deviceLimit: 5,
    featured: true,
    features: ['5 devices'],
    featureItems: [{ icon: 'devices', text: '5 devices' }],
    available: false
  }
];

module.exports = { plans };

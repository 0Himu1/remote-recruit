export const pricingPlans = [
  {
    name: 'Basic',
    price: 'Free',
    features: [
      { label: '1 Active Job', included: true },
      { label: 'Basic List Placement', included: true },
      { label: 'Unlimited Job Applicants', included: false },
      { label: 'Invite Anyone to Apply to Your Jobs', included: false },
    ],
  },
  {
    name: 'Per Month',
    price: '$79.99',
    premium: true,
    features: [
      { label: 'Unlimited Job Posts', included: true },
      { label: 'Instant Job Post Approval', included: true },
      { label: 'Premium List Placement', included: true },
      { label: 'Unlimited Job Applicants', included: true },
    ],
  },
];

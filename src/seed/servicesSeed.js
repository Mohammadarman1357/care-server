import Service from '../models/Service.js'

export const INITIAL_SERVICES = [
  {
    slug: 'baby-care',
    title: 'Baby Care',
    category: 'Child Care',
    tagline: 'Attentive, nurturing childcare in the comfort of your home.',
    shortDescription:
      'Reliable babysitters and trained nannies for infants and toddlers, covering feeding, safe play, nap routines, and early learning.',
    fullDescription:
      'Our Baby Care service connects families with compassionate, experienced caregivers who support your child’s daily routine at home. Whether you need a few hours of daytime assistance or multi-day support, caregivers focus on safety, gentle engagement, hygiene, and age-appropriate activities so parents can have peace of mind.',
    image: '/images/baby-care.jpg',
    hourlyRate: 450,
    dailyRate: 3200,
    rating: 4.9,
    reviewCount: 128,
    features: [
      'Infant & toddler feeding support',
      'Safe indoor play & storytime',
      'Diaper changing & hygiene care',
      'Consistent nap & bedtime routines',
    ],
    benefits: [
      'One-on-one attention tailored to your child’s temperament and schedule',
      'Familiar home environment that reduces separation anxiety',
      'Flexible hourly or full-day booking options for working parents',
      'Clear communication and regular check-in updates during care',
    ],
    faqs: [
      {
        question: 'What ages do Baby Care caregivers support?',
        answer:
          'Caregivers support newborns (with parent guidance), infants, and toddlers up to 8 years old.',
      },
      {
        question: 'Can I book for just a few hours?',
        answer:
          'Yes. You can book flexibly by the hour (minimum 2 hours recommended) or by full days.',
      },
      {
        question: 'Are meals prepared for the child?',
        answer:
          'Caregivers can warm and serve parent-prepared meals, formula, or simple snacks according to your instructions.',
      },
    ],
  },
  {
    slug: 'elderly-care',
    title: 'Elderly Care',
    category: 'Senior Care',
    tagline: 'Dignified companionship and daily living assistance for seniors.',
    shortDescription:
      'Patient, respectful support for older adults including mobility assistance, meal reminders, companionship, and light housekeeping.',
    fullDescription:
      'Elderly Care is designed to help senior family members live comfortably and safely at home. Caregivers provide warm companionship, gentle mobility support, timely meal and medication reminders, and assistance with daily routines while respecting your loved one’s dignity and independence.',
    image: '/images/elderly-care.jpg',
    hourlyRate: 500,
    dailyRate: 3600,
    rating: 4.9,
    reviewCount: 164,
    features: [
      'Friendly daily companionship',
      'Mobility & walking assistance',
      'Meal & medication reminders',
      'Light tidying & routine support',
    ],
    benefits: [
      'Reduces loneliness through meaningful conversation and shared activities',
      'Helps prevent falls with attentive supervision around the home',
      'Supports family caregivers by offering dependable respite care',
      'Respectful, unhurried assistance tailored to senior needs',
    ],
    faqs: [
      {
        question: 'Does Elderly Care include medical procedures?',
        answer:
          'Elderly Care focuses on non-medical daily living support and reminders. For post-hospital recovery support, please view our Sick People Care service.',
      },
      {
        question: 'Can a family member stay home during the visit?',
        answer:
          'Of course. Family members are always welcome to be present or coordinate care remotely.',
      },
      {
        question: 'Can I book recurring multi-day care?',
        answer:
          'Yes, you can select daily packages for multi-day coverage directly on the booking page.',
      },
    ],
  },
  {
    slug: 'sick-people-care',
    title: 'Sick People Care',
    category: 'Recovery & Special Care',
    tagline: 'Dedicated recovery assistance and attentive bedside comfort.',
    shortDescription:
      'Calm, supportive home care for patients recovering from illness, surgery, or managing limited mobility and special care needs.',
    fullDescription:
      'Recovering from illness or surgery is easier in a peaceful home setting. Our Sick People Care service provides attentive non-clinical bedside support, hydration and nutrition assistance, comfort positioning, and routine monitoring so patients can rest and recover with dedicated help nearby.',
    image: '/images/sick-care.jpg',
    hourlyRate: 600,
    dailyRate: 4200,
    rating: 4.8,
    reviewCount: 95,
    features: [
      'Post-hospital recovery support',
      'Bedside comfort & hydration help',
      'Scheduled rest & routine tracking',
      'Mobility & transfer assistance',
    ],
    benefits: [
      'Consistent bedside presence while family members manage work or errands',
      'Calm, patient-centered environment that supports faster comfort',
      'Structured support for meal times, hydration, and prescribed rest',
      'Seamless coordination with family care notes and instructions',
    ],
    faqs: [
      {
        question: 'Is this service suitable after hospital discharge?',
        answer:
          'Yes, it is ideal for non-emergency post-discharge comfort, mobility assistance, and daily routine support.',
      },
      {
        question: 'Do caregivers administer injections or IVs?',
        answer:
          'No, this service covers non-invasive personal care, reminders, and comfort support. Always consult a licensed physician for clinical procedures.',
      },
      {
        question: 'Can I specify special dietary or mobility notes?',
        answer:
          'Yes, you can include care notes and address instructions during the booking process.',
      },
    ],
  },
]

export async function ensureServicesSeeded() {
  const count = await Service.countDocuments()
  if (count === 0) {
    await Service.insertMany(INITIAL_SERVICES)
    console.log('Seeded initial Care.xyz services into MongoDB.')
  }
}

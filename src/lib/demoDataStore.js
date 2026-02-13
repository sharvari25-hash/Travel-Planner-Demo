import allToursSeed from '../data/allTours.json';

const STORAGE_KEY = 'wanderwise-demo-store-v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const DEMO_PASSWORD = 'demo123';

const transportLabels = {
  suv: 'Luxury SUV',
  van: 'Comfort Van',
  bus: 'Shuttle Bus',
};

const cloneDeep = (value) => JSON.parse(JSON.stringify(value));

const slugify = (value = '') =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

const destinationKey = (destination, country) =>
  `${String(destination || '').trim().toLowerCase()}|${String(country || '').trim().toLowerCase()}`;

const toDateIso = (value) => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString();
  }
  return parsed.toISOString();
};

const addDays = (dateValue, days) => {
  const parsed = new Date(dateValue);
  const timestamp = Number.isNaN(parsed.getTime()) ? Date.now() : parsed.getTime();
  return new Date(timestamp + days * DAY_MS).toISOString();
};

const getDaysLeft = (startDate) => {
  const parsed = new Date(startDate);
  if (Number.isNaN(parsed.getTime())) {
    return 0;
  }

  const diff = Math.ceil((parsed.getTime() - Date.now()) / DAY_MS);
  return Math.max(0, diff);
};

const getTripStatusFromDates = (startDate, endDate) => {
  const now = Date.now();
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  if (Number.isNaN(start) || Number.isNaN(end)) {
    return 'Upcoming';
  }

  return end < now ? 'Completed' : 'Upcoming';
};

const getSessionUser = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const getSessionUserId = () => String(getSessionUser()?.id || '');
const getSessionUserRole = () => String(getSessionUser()?.role || '');
const buildAvatar = (email) => `https://i.pravatar.cc/150?u=${encodeURIComponent(email)}`;

const DEMO_TRAVELER_EMAIL_BY_USER_ID = {
  'usr-2001': 'alfiyaabsharsheikh@wanderwise.com',
  'usr-2002': 'priyankatripathy@wanderwise.com',
  'usr-2003': 'ranganatha@wanderwise.com',
  'usr-2004': 'mdzakirhussain@wanderwise.com',
  'usr-2005': 'sharvarikarnase@wanderwise.com',
  'usr-2006': 'swaranjalikamble@wanderwise.com',
};

const toursCatalog = Array.isArray(allToursSeed)
  ? allToursSeed.map((tour) => ({
      destination: String(tour.destination || ''),
      country: String(tour.country || ''),
      category: String(tour.category || 'Adventure'),
      duration: Math.max(1, Number(tour.duration || 5)),
      img: String(tour.img || ''),
      plan: Array.isArray(tour.plan) ? tour.plan : [],
      slug: String(tour.slug || slugify(tour.destination || '')),
    }))
  : [];

const toursByKey = new Map(toursCatalog.map((tour) => [destinationKey(tour.destination, tour.country), tour]));
const getTourDetails = (destination, country) =>
  toursByKey.get(destinationKey(destination, country)) || null;

const buildSeedUsers = () => [
  {
    id: 'adm-1001',
    name: 'Wanderwise Admin',
    email: 'admin@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '9000000000',
    role: 'ADMIN',
    status: 'ACTIVE',
    lastLogin: '2026-02-12T09:10:00.000Z',
    avatar: buildAvatar('admin@wanderwise.com'),
  },
  {
    id: 'usr-2001',
    name: 'Alfiya Abshar Sheikh',
    email: 'alfiyaabsharsheikh@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '8951143399',
    role: 'USER',
    status: 'ACTIVE',
    lastLogin: '2026-02-12T13:25:00.000Z',
    avatar: buildAvatar('alfiyaabsharsheikh@wanderwise.com'),
  },
  {
    id: 'usr-2002',
    name: 'Priyanka Tripathy',
    email: 'priyankatripathy@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '8658943184',
    role: 'USER',
    status: 'ACTIVE',
    lastLogin: '2026-02-11T17:20:00.000Z',
    avatar: buildAvatar('priyankatripathy@wanderwise.com'),
  },
  {
    id: 'usr-2003',
    name: 'Ranganatha',
    email: 'ranganatha@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '9844494831',
    role: 'USER',
    status: 'ACTIVE',
    lastLogin: '2026-02-10T08:05:00.000Z',
    avatar: buildAvatar('ranganatha@wanderwise.com'),
  },
  {
    id: 'usr-2004',
    name: 'MD Zakir Hussain',
    email: 'mdzakirhussain@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '7494004494',
    role: 'USER',
    status: 'ACTIVE',
    lastLogin: '2026-02-12T06:42:00.000Z',
    avatar: buildAvatar('mdzakirhussain@wanderwise.com'),
  },
  {
    id: 'usr-2005',
    name: 'Sharvari Karnase',
    email: 'sharvarikarnase@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '9028985983',
    role: 'USER',
    status: 'ACTIVE',
    lastLogin: '2026-02-08T18:15:00.000Z',
    avatar: buildAvatar('sharvarikarnase@wanderwise.com'),
  },
  {
    id: 'usr-2006',
    name: 'Swaranjali Prabhakar Kamble',
    email: 'swaranjalikamble@wanderwise.com',
    password: DEMO_PASSWORD,
    mobileNumber: '9307372060',
    role: 'USER',
    status: 'ACTIVE',
    lastLogin: '2026-02-09T14:32:00.000Z',
    avatar: buildAvatar('swaranjalikamble@wanderwise.com'),
  },
];

const buildSeedSettingsByUserId = (users) =>
  users.reduce((acc, user) => {
    acc[user.id] = {
      userId: user.id,
      name: user.name,
      email: user.email,
      mobileNumber: user.mobileNumber,
      avatar: user.avatar,
      preferredLanguage: 'English',
      preferredCurrency: 'INR',
      timeFormat: '12_HOUR',
      timeZone: 'Asia/Kolkata',
      emailNotificationsEnabled: true,
      smsNotificationsEnabled: true,
    };
    return acc;
  }, {});

const makeCollaborators = (bookingId, travelerName, travelersCount = 1) => {
  const list = [
    {
      id: `${bookingId}-traveler-1`,
      name: travelerName,
      avatarUrl: buildAvatar(`${slugify(travelerName)}@wanderwise.local`),
    },
  ];

  for (let i = 2; i <= travelersCount; i += 1) {
    list.push({
      id: `${bookingId}-traveler-${i}`,
      name: `Traveler ${i}`,
      avatarUrl: buildAvatar(`${bookingId}-traveler-${i}@wanderwise.local`),
    });
  }

  return list;
};

const buildItineraryFromTour = (tour, duration) => {
  if (!tour || !Array.isArray(tour.plan) || tour.plan.length === 0) {
    return Array.from({ length: duration }, (_entry, index) => ({
      day: index + 1,
      title: `Explore local highlights (Day ${index + 1})`,
    }));
  }

  return tour.plan.slice(0, duration).map((title, index) => ({
    day: index + 1,
    title,
  }));
};

const buildTripRecord = ({
  tripId,
  travelerId,
  bookingRecordId,
  bookingId,
  bookingStatus,
  destination,
  country,
  startDate,
  duration,
  travelersCount,
  transportation,
  totalBudget,
  spentBudget,
  travelerName,
}) => {
  const tour = getTourDetails(destination, country);
  const safeDuration = Math.max(1, Number(duration || tour?.duration || 5));
  const normalizedStart = toDateIso(startDate);
  const endDate = addDays(normalizedStart, safeDuration - 1);
  return {
    id: tripId,
    travelerId,
    bookingRecordId,
    bookingId,
    bookingStatus,
    status: getTripStatusFromDates(normalizedStart, endDate),
    destination,
    country,
    startDate: normalizedStart,
    endDate,
    travelersCount: Math.max(1, Number(travelersCount || 1)),
    transportation: transportLabels[transportation] || transportation || 'Comfort Van',
    budget: {
      total: Math.max(0, Number(totalBudget || 0)),
      spent: Math.max(0, Number(spentBudget || 0)),
    },
    imageUrl: tour?.img || 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1600&q=60',
    itinerary: buildItineraryFromTour(tour, safeDuration),
    collaborators: makeCollaborators(bookingId, travelerName, travelersCount),
  };
};

const buildSeedBookings = () => [
  {
    bookingRecordId: 5001,
    id: 'BK-10001',
    travelerId: 'usr-2001',
    travelerName: 'Alfiya Abshar Sheikh',
    travelerEmail: 'alfiyaabsharsheikh@wanderwise.com',
    destination: 'Tokyo',
    country: 'Japan',
    travelDate: '2026-04-12T00:00:00.000Z',
    transportation: 'van',
    travelersCount: 2,
    travelers: [{ name: 'Alfiya Abshar Sheikh', age: 27, gender: 'female' }, { name: 'Traveler 2', age: 28, gender: 'male' }],
    amountPerTraveler: 89000,
    totalAmount: 178000,
    currency: 'INR',
    requestedAt: '2026-01-15T09:20:00.000Z',
    status: 'APPROVED',
    adminNote: 'Approved for spring travel window.',
  },
  {
    bookingRecordId: 5002,
    id: 'BK-10002',
    travelerId: 'usr-2002',
    travelerName: 'Priyanka Tripathy',
    travelerEmail: 'priyankatripathy@wanderwise.com',
    destination: 'Santorini',
    country: 'Greece',
    travelDate: '2026-05-20T00:00:00.000Z',
    transportation: 'suv',
    travelersCount: 2,
    travelers: [{ name: 'Priyanka Tripathy', age: 29, gender: 'female' }, { name: 'Traveler 2', age: 31, gender: 'male' }],
    amountPerTraveler: 112000,
    totalAmount: 224000,
    currency: 'INR',
    requestedAt: '2026-01-28T12:10:00.000Z',
    status: 'APPROVED',
    adminNote: '',
  },
  {
    bookingRecordId: 5003,
    id: 'BK-10003',
    travelerId: 'usr-2003',
    travelerName: 'Ranganatha',
    travelerEmail: 'ranganatha@wanderwise.com',
    destination: 'Barcelona',
    country: 'Spain',
    travelDate: '2025-11-08T00:00:00.000Z',
    transportation: 'bus',
    travelersCount: 1,
    travelers: [{ name: 'Ranganatha', age: 34, gender: 'male' }],
    amountPerTraveler: 98000,
    totalAmount: 98000,
    currency: 'INR',
    requestedAt: '2025-09-12T07:40:00.000Z',
    status: 'APPROVED',
    adminNote: '',
  },
  {
    bookingRecordId: 5004,
    id: 'BK-10004',
    travelerId: 'usr-2004',
    travelerName: 'MD Zakir Hussain',
    travelerEmail: 'mdzakirhussain@wanderwise.com',
    destination: 'Dubai',
    country: 'UAE',
    travelDate: '2026-03-18T00:00:00.000Z',
    transportation: 'suv',
    travelersCount: 2,
    travelers: [{ name: 'MD Zakir Hussain', age: 30, gender: 'male' }, { name: 'Traveler 2', age: 27, gender: 'female' }],
    amountPerTraveler: 121000,
    totalAmount: 242000,
    currency: 'INR',
    requestedAt: '2026-02-01T10:15:00.000Z',
    status: 'PENDING',
    adminNote: '',
  },
  {
    bookingRecordId: 5005,
    id: 'BK-10005',
    travelerId: 'usr-2005',
    travelerName: 'Sharvari Karnase',
    travelerEmail: 'sharvarikarnase@wanderwise.com',
    destination: 'Paris',
    country: 'France',
    travelDate: '2026-06-02T00:00:00.000Z',
    transportation: 'van',
    travelersCount: 1,
    travelers: [{ name: 'Sharvari Karnase', age: 25, gender: 'female' }],
    amountPerTraveler: 104000,
    totalAmount: 104000,
    currency: 'INR',
    requestedAt: '2026-01-22T14:40:00.000Z',
    status: 'APPROVED',
    adminNote: '',
  },
  {
    bookingRecordId: 5006,
    id: 'BK-10006',
    travelerId: 'usr-2006',
    travelerName: 'Swaranjali Prabhakar Kamble',
    travelerEmail: 'swaranjalikamble@wanderwise.com',
    destination: 'Chiang Mai',
    country: 'Thailand',
    travelDate: '2026-07-09T00:00:00.000Z',
    transportation: 'bus',
    travelersCount: 2,
    travelers: [{ name: 'Swaranjali Prabhakar Kamble', age: 24, gender: 'female' }, { name: 'Traveler 2', age: 24, gender: 'female' }],
    amountPerTraveler: 87000,
    totalAmount: 174000,
    currency: 'INR',
    requestedAt: '2026-02-05T08:20:00.000Z',
    status: 'PENDING_PAYMENT',
    adminNote: 'Awaiting payment completion.',
  },
  {
    bookingRecordId: 5007,
    id: 'BK-10007',
    travelerId: 'usr-2002',
    travelerName: 'Priyanka Tripathy',
    travelerEmail: 'priyankatripathy@wanderwise.com',
    destination: 'Baa Atoll',
    country: 'Maldives',
    travelDate: '2026-08-18T00:00:00.000Z',
    transportation: 'suv',
    travelersCount: 2,
    travelers: [{ name: 'Priyanka Tripathy', age: 29, gender: 'female' }, { name: 'Traveler 2', age: 31, gender: 'male' }],
    amountPerTraveler: 135000,
    totalAmount: 270000,
    currency: 'INR',
    requestedAt: '2026-02-06T12:55:00.000Z',
    status: 'REJECTED',
    adminNote: 'Selected travel date is no longer available. Please choose an alternate date.',
  },
  {
    bookingRecordId: 5008,
    id: 'BK-10008',
    travelerId: 'usr-2006',
    travelerName: 'Swaranjali Prabhakar Kamble',
    travelerEmail: 'swaranjalikamble@wanderwise.com',
    destination: 'Rovaniemi',
    country: 'Finland',
    travelDate: '2026-04-22T00:00:00.000Z',
    transportation: 'van',
    travelersCount: 2,
    travelers: [{ name: 'Swaranjali Prabhakar Kamble', age: 24, gender: 'female' }, { name: 'Traveler 2', age: 24, gender: 'male' }],
    amountPerTraveler: 95000,
    totalAmount: 190000,
    currency: 'INR',
    requestedAt: '2026-01-18T10:25:00.000Z',
    status: 'APPROVED',
    adminNote: '',
  },
];

const buildSeedPayments = () => [
  {
    paymentRecordId: 9001,
    id: 'PMT-70001',
    bookingRecordId: 5001,
    bookingId: 'BK-10001',
    travelerId: 'usr-2001',
    travelerName: 'Alfiya Abshar Sheikh',
    travelerEmail: 'alfiyaabsharsheikh@wanderwise.com',
    method: 'CARD',
    status: 'SUCCESS',
    amount: 178000,
    currency: 'INR',
    paidAt: '2026-01-15T09:40:00.000Z',
  },
  {
    paymentRecordId: 9002,
    id: 'PMT-70002',
    bookingRecordId: 5002,
    bookingId: 'BK-10002',
    travelerId: 'usr-2002',
    travelerName: 'Priyanka Tripathy',
    travelerEmail: 'priyankatripathy@wanderwise.com',
    method: 'UPI',
    status: 'SUCCESS',
    amount: 224000,
    currency: 'INR',
    paidAt: '2026-01-28T13:20:00.000Z',
  },
  {
    paymentRecordId: 9003,
    id: 'PMT-70003',
    bookingRecordId: 5003,
    bookingId: 'BK-10003',
    travelerId: 'usr-2003',
    travelerName: 'Ranganatha',
    travelerEmail: 'ranganatha@wanderwise.com',
    method: 'BANK_TRANSFER',
    status: 'SUCCESS',
    amount: 98000,
    currency: 'INR',
    paidAt: '2025-09-12T08:10:00.000Z',
  },
  {
    paymentRecordId: 9004,
    id: 'PMT-70004',
    bookingRecordId: 5004,
    bookingId: 'BK-10004',
    travelerId: 'usr-2004',
    travelerName: 'MD Zakir Hussain',
    travelerEmail: 'mdzakirhussain@wanderwise.com',
    method: 'CARD',
    status: 'SUCCESS',
    amount: 242000,
    currency: 'INR',
    paidAt: '2026-02-01T10:30:00.000Z',
  },
  {
    paymentRecordId: 9005,
    id: 'PMT-70005',
    bookingRecordId: 5005,
    bookingId: 'BK-10005',
    travelerId: 'usr-2005',
    travelerName: 'Sharvari Karnase',
    travelerEmail: 'sharvarikarnase@wanderwise.com',
    method: 'UPI',
    status: 'SUCCESS',
    amount: 104000,
    currency: 'INR',
    paidAt: '2026-01-22T15:10:00.000Z',
  },
  {
    paymentRecordId: 9006,
    id: 'PMT-70006',
    bookingRecordId: 5007,
    bookingId: 'BK-10007',
    travelerId: 'usr-2002',
    travelerName: 'Priyanka Tripathy',
    travelerEmail: 'priyankatripathy@wanderwise.com',
    method: 'CARD',
    status: 'REFUNDED',
    amount: 270000,
    currency: 'INR',
    paidAt: '2026-02-06T13:20:00.000Z',
  },
  {
    paymentRecordId: 9007,
    id: 'PMT-70007',
    bookingRecordId: 5008,
    bookingId: 'BK-10008',
    travelerId: 'usr-2006',
    travelerName: 'Swaranjali Prabhakar Kamble',
    travelerEmail: 'swaranjalikamble@wanderwise.com',
    method: 'UPI',
    status: 'SUCCESS',
    amount: 190000,
    currency: 'INR',
    paidAt: '2026-01-18T10:55:00.000Z',
  },
];

const buildSeedTrips = () => [
  buildTripRecord({
    tripId: 'trip-3001',
    travelerId: 'usr-2001',
    bookingRecordId: 5001,
    bookingId: 'BK-10001',
    bookingStatus: 'APPROVED',
    destination: 'Tokyo',
    country: 'Japan',
    startDate: '2026-04-12T00:00:00.000Z',
    duration: 7,
    travelersCount: 2,
    transportation: 'van',
    totalBudget: 178000,
    spentBudget: 74000,
    travelerName: 'Alfiya Abshar Sheikh',
  }),
  buildTripRecord({
    tripId: 'trip-3002',
    travelerId: 'usr-2002',
    bookingRecordId: 5002,
    bookingId: 'BK-10002',
    bookingStatus: 'APPROVED',
    destination: 'Santorini',
    country: 'Greece',
    startDate: '2026-05-20T00:00:00.000Z',
    duration: 5,
    travelersCount: 2,
    transportation: 'suv',
    totalBudget: 224000,
    spentBudget: 96000,
    travelerName: 'Priyanka Tripathy',
  }),
  buildTripRecord({
    tripId: 'trip-3003',
    travelerId: 'usr-2003',
    bookingRecordId: 5003,
    bookingId: 'BK-10003',
    bookingStatus: 'APPROVED',
    destination: 'Barcelona',
    country: 'Spain',
    startDate: '2025-11-08T00:00:00.000Z',
    duration: 5,
    travelersCount: 1,
    transportation: 'bus',
    totalBudget: 98000,
    spentBudget: 98000,
    travelerName: 'Ranganatha',
  }),
  buildTripRecord({
    tripId: 'trip-3004',
    travelerId: 'usr-2004',
    bookingRecordId: 5004,
    bookingId: 'BK-10004',
    bookingStatus: 'PENDING',
    destination: 'Dubai',
    country: 'UAE',
    startDate: '2026-03-18T00:00:00.000Z',
    duration: 5,
    travelersCount: 2,
    transportation: 'suv',
    totalBudget: 242000,
    spentBudget: 87000,
    travelerName: 'MD Zakir Hussain',
  }),
  buildTripRecord({
    tripId: 'trip-3005',
    travelerId: 'usr-2005',
    bookingRecordId: 5005,
    bookingId: 'BK-10005',
    bookingStatus: 'APPROVED',
    destination: 'Paris',
    country: 'France',
    startDate: '2026-06-02T00:00:00.000Z',
    duration: 5,
    travelersCount: 1,
    transportation: 'van',
    totalBudget: 104000,
    spentBudget: 43000,
    travelerName: 'Sharvari Karnase',
  }),
  buildTripRecord({
    tripId: 'trip-3006',
    travelerId: 'usr-2006',
    bookingRecordId: 5008,
    bookingId: 'BK-10008',
    bookingStatus: 'APPROVED',
    destination: 'Rovaniemi',
    country: 'Finland',
    startDate: '2026-04-22T00:00:00.000Z',
    duration: 5,
    travelersCount: 2,
    transportation: 'van',
    totalBudget: 190000,
    spentBudget: 62000,
    travelerName: 'Swaranjali Prabhakar Kamble',
  }),
];

const buildSeedTravelerNotificationsByUserId = () => ({
  'usr-2001': [
    {
      notificationId: 11001,
      type: 'BOOKING',
      title: 'Booking Approved',
      message: 'BK-10001 is approved. Enjoy your Tokyo trip.',
      read: false,
      createdAt: '2026-01-16T08:10:00.000Z',
    },
    {
      notificationId: 11002,
      type: 'PAYMENT',
      title: 'Payment Received',
      message: 'Payment PMT-70001 processed successfully.',
      read: true,
      createdAt: '2026-01-15T10:05:00.000Z',
    },
  ],
  'usr-2002': [
    {
      notificationId: 12001,
      type: 'TRIP',
      title: 'Trip Reminder',
      message: 'Your Santorini trip starts in a few weeks.',
      read: false,
      createdAt: '2026-02-10T06:20:00.000Z',
    },
    {
      notificationId: 12002,
      type: 'BOOKING',
      title: 'Booking Rejected',
      message: 'BK-10007 was rejected. Please choose a new date.',
      read: false,
      createdAt: '2026-02-07T09:30:00.000Z',
    },
  ],
  'usr-2003': [
    {
      notificationId: 13001,
      type: 'TRIP',
      title: 'Trip Completed',
      message: 'Hope you enjoyed your Barcelona journey.',
      read: true,
      createdAt: '2025-11-15T11:35:00.000Z',
    },
  ],
  'usr-2004': [
    {
      notificationId: 14001,
      type: 'BOOKING',
      title: 'Awaiting Approval',
      message: 'BK-10004 is pending admin approval.',
      read: false,
      createdAt: '2026-02-01T11:00:00.000Z',
    },
  ],
  'usr-2005': [
    {
      notificationId: 15001,
      type: 'PAYMENT',
      title: 'Payment Confirmed',
      message: 'Payment PMT-70005 confirmed for your Paris booking.',
      read: false,
      createdAt: '2026-01-22T15:20:00.000Z',
    },
  ],
  'usr-2006': [
    {
      notificationId: 16001,
      type: 'BOOKING',
      title: 'Complete Payment',
      message: 'Finish payment for BK-10006 to submit your request.',
      read: false,
      createdAt: '2026-02-05T08:30:00.000Z',
    },
    {
      notificationId: 16002,
      type: 'BOOKING',
      title: 'Booking Approved',
      message: 'BK-10008 is approved. Your Finland trip is confirmed.',
      read: true,
      createdAt: '2026-01-18T11:10:00.000Z',
    },
  ],
});

const buildSeedContactMessages = () => [
  {
    messageId: 20001,
    id: 'MSG-20001',
    fullName: 'Nikhil Sharma',
    email: 'nikhil.sharma@example.com',
    subject: 'Family package inquiry',
    message: 'Can you share details for Japan family tours in April?',
    read: false,
    createdAt: '2026-02-11T07:35:00.000Z',
  },
  {
    messageId: 20002,
    id: 'MSG-20002',
    fullName: 'Sana Khan',
    email: 'sana.khan@example.com',
    subject: 'Payment confirmation',
    message: 'I completed payment yesterday. Please confirm status.',
    read: true,
    createdAt: '2026-02-10T15:45:00.000Z',
  },
];

const buildSeedStore = () => {
  const users = buildSeedUsers();
  const bookings = buildSeedBookings();
  const payments = buildSeedPayments();
  const trips = buildSeedTrips();
  const settingsByUserId = buildSeedSettingsByUserId(users);
  const travelerNotificationsByUserId = buildSeedTravelerNotificationsByUserId();
  const contactMessages = buildSeedContactMessages();

  return {
    version: 1,
    users,
    bookings,
    payments,
    trips,
    settingsByUserId,
    travelerNotificationsByUserId,
    contactMessages,
    counters: {
      user: 2600,
      bookingRecordId: Math.max(...bookings.map((entry) => Number(entry.bookingRecordId || 0)), 5000),
      paymentRecordId: Math.max(...payments.map((entry) => Number(entry.paymentRecordId || 0)), 9000),
      trip: 3300,
      contactMessageId: Math.max(...contactMessages.map((entry) => Number(entry.messageId || 0)), 20000),
      travelerNotificationId: 17000,
    },
  };
};

const demoSeedStore = buildSeedStore();

const ensureSeedPresence = (store) => {
  const userIdSet = new Set(store.users.map((entry) => String(entry.id)));
  demoSeedStore.users.forEach((entry) => {
    if (!userIdSet.has(String(entry.id))) {
      store.users.push(cloneDeep(entry));
    }
  });

  const bookingIdSet = new Set(store.bookings.map((entry) => Number(entry.bookingRecordId)));
  demoSeedStore.bookings.forEach((entry) => {
    if (!bookingIdSet.has(Number(entry.bookingRecordId))) {
      store.bookings.push(cloneDeep(entry));
    }
  });

  const paymentIdSet = new Set(store.payments.map((entry) => Number(entry.paymentRecordId)));
  demoSeedStore.payments.forEach((entry) => {
    if (!paymentIdSet.has(Number(entry.paymentRecordId))) {
      store.payments.push(cloneDeep(entry));
    }
  });

  const tripIdSet = new Set(store.trips.map((entry) => String(entry.id)));
  demoSeedStore.trips.forEach((entry) => {
    if (!tripIdSet.has(String(entry.id))) {
      store.trips.push(cloneDeep(entry));
    }
  });

  const contactIdSet = new Set(store.contactMessages.map((entry) => Number(entry.messageId)));
  demoSeedStore.contactMessages.forEach((entry) => {
    if (!contactIdSet.has(Number(entry.messageId))) {
      store.contactMessages.push(cloneDeep(entry));
    }
  });

  Object.entries(demoSeedStore.settingsByUserId).forEach(([userId, setting]) => {
    if (!store.settingsByUserId[userId]) {
      store.settingsByUserId[userId] = cloneDeep(setting);
    }
  });

  Object.entries(demoSeedStore.travelerNotificationsByUserId).forEach(([userId, notifications]) => {
    if (!Array.isArray(store.travelerNotificationsByUserId[userId])) {
      store.travelerNotificationsByUserId[userId] = cloneDeep(notifications);
      return;
    }

    const existingIds = new Set(
      store.travelerNotificationsByUserId[userId].map((entry) => Number(entry.notificationId))
    );
    notifications.forEach((entry) => {
      if (!existingIds.has(Number(entry.notificationId))) {
        store.travelerNotificationsByUserId[userId].push(cloneDeep(entry));
      }
    });
  });

  return store;
};

const normalizeDemoTravelerEmails = (store) => {
  Object.entries(DEMO_TRAVELER_EMAIL_BY_USER_ID).forEach(([userId, email]) => {
    const user = store.users.find((entry) => String(entry.id) === String(userId));
    if (user) {
      user.email = email;
      user.avatar = buildAvatar(email);
    }

    if (store.settingsByUserId[userId]) {
      store.settingsByUserId[userId].email = email;
      store.settingsByUserId[userId].avatar = buildAvatar(email);
    }
  });

  store.bookings = store.bookings.map((entry) => {
    const normalizedEmail = DEMO_TRAVELER_EMAIL_BY_USER_ID[String(entry.travelerId)];
    if (!normalizedEmail) {
      return entry;
    }

    return {
      ...entry,
      travelerEmail: normalizedEmail,
    };
  });

  store.payments = store.payments.map((entry) => {
    const normalizedEmail = DEMO_TRAVELER_EMAIL_BY_USER_ID[String(entry.travelerId)];
    if (!normalizedEmail) {
      return entry;
    }

    return {
      ...entry,
      travelerEmail: normalizedEmail,
    };
  });

  return store;
};

const syncStoredSessionUserEmail = () => {
  if (!canUseStorage()) {
    return;
  }

  try {
    const rawUser = window.localStorage.getItem('user');
    if (!rawUser) {
      return;
    }

    const parsed = JSON.parse(rawUser);
    if (!parsed || typeof parsed !== 'object') {
      return;
    }

    const normalizedEmail = DEMO_TRAVELER_EMAIL_BY_USER_ID[String(parsed.id)];
    if (!normalizedEmail) {
      return;
    }

    if (parsed.email === normalizedEmail) {
      return;
    }

    const nextUser = {
      ...parsed,
      email: normalizedEmail,
      avatar: buildAvatar(normalizedEmail),
    };
    window.localStorage.setItem('user', JSON.stringify(nextUser));
  } catch {
    // ignore malformed stored user profile
  }
};

const canUseStorage = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

const readStore = () => {
  if (!canUseStorage()) {
    return cloneDeep(demoSeedStore);
  }

  const rawValue = window.localStorage.getItem(STORAGE_KEY);
  if (!rawValue) {
    const seeded = cloneDeep(demoSeedStore);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    const parsed = JSON.parse(rawValue);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid demo store payload');
    }

    const merged = {
      ...cloneDeep(demoSeedStore),
      ...parsed,
      users: Array.isArray(parsed.users) ? parsed.users : cloneDeep(demoSeedStore.users),
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : cloneDeep(demoSeedStore.bookings),
      payments: Array.isArray(parsed.payments) ? parsed.payments : cloneDeep(demoSeedStore.payments),
      trips: Array.isArray(parsed.trips) ? parsed.trips : cloneDeep(demoSeedStore.trips),
      settingsByUserId:
        parsed.settingsByUserId && typeof parsed.settingsByUserId === 'object'
          ? parsed.settingsByUserId
          : cloneDeep(demoSeedStore.settingsByUserId),
      travelerNotificationsByUserId:
        parsed.travelerNotificationsByUserId && typeof parsed.travelerNotificationsByUserId === 'object'
          ? parsed.travelerNotificationsByUserId
          : cloneDeep(demoSeedStore.travelerNotificationsByUserId),
      contactMessages: Array.isArray(parsed.contactMessages)
        ? parsed.contactMessages
        : cloneDeep(demoSeedStore.contactMessages),
      counters: {
        ...demoSeedStore.counters,
        ...(parsed.counters || {}),
      },
    };

    const normalized = normalizeDemoTravelerEmails(ensureSeedPresence(merged));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    syncStoredSessionUserEmail();
    return normalized;
  } catch {
    const seeded = cloneDeep(demoSeedStore);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
};

const writeStore = (store) => {
  if (canUseStorage()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }

  return store;
};

const getUserById = (store, userId) =>
  store.users.find((entry) => String(entry.id) === String(userId)) || null;

const sanitizeAuthUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.mobileNumber || '',
  mobileNumber: user.mobileNumber || '',
  avatar: user.avatar || buildAvatar(user.email),
});

const asRole = (value) => (String(value || '').toUpperCase() === 'ADMIN' ? 'ADMIN' : 'USER');

const asStatus = (value) => {
  const normalized = String(value || '').toUpperCase();
  if (normalized === 'SUSPENDED' || normalized === 'DISABLED') {
    return normalized;
  }
  return 'ACTIVE';
};

const nextCounter = (store, key) => {
  const currentValue = Number(store.counters?.[key] || 0) + 1;
  store.counters[key] = currentValue;
  return currentValue;
};

const notifyTraveler = (store, travelerId, entry) => {
  const key = String(travelerId);
  if (!Array.isArray(store.travelerNotificationsByUserId[key])) {
    store.travelerNotificationsByUserId[key] = [];
  }

  const notificationId = nextCounter(store, 'travelerNotificationId');
  store.travelerNotificationsByUserId[key].unshift({
    notificationId,
    type: entry.type || 'SYSTEM',
    title: entry.title || 'Notification',
    message: entry.message || '',
    read: false,
    createdAt: entry.createdAt || new Date().toISOString(),
  });
};

const mapTransport = (value) => {
  const normalized = String(value || '').toLowerCase();
  if (normalized === 'suv' || normalized === 'van' || normalized === 'bus') {
    return normalized;
  }
  return 'van';
};

const createTripFromBooking = (store, booking) => {
  const traveler = getUserById(store, booking.travelerId);
  if (!traveler) {
    return null;
  }

  const tour = getTourDetails(booking.destination, booking.country);
  const duration = Math.max(1, Number(tour?.duration || 5));
  const tripData = buildTripRecord({
    tripId: `trip-${nextCounter(store, 'trip')}`,
    travelerId: booking.travelerId,
    bookingRecordId: booking.bookingRecordId,
    bookingId: booking.id,
    bookingStatus: booking.status,
    destination: booking.destination,
    country: booking.country,
    startDate: booking.travelDate,
    duration,
    travelersCount: booking.travelersCount,
    transportation: booking.transportation,
    totalBudget: booking.totalAmount,
    spentBudget: Math.round(Number(booking.totalAmount || 0) * 0.35),
    travelerName: traveler.name,
  });

  const existingIndex = store.trips.findIndex(
    (entry) => Number(entry.bookingRecordId) === Number(booking.bookingRecordId)
  );

  if (existingIndex >= 0) {
    store.trips[existingIndex] = {
      ...store.trips[existingIndex],
      ...tripData,
      id: store.trips[existingIndex].id,
    };
    return store.trips[existingIndex];
  }

  store.trips.unshift(tripData);
  return tripData;
};

const getUserTrips = (store, userId) =>
  store.trips
    .filter((entry) => String(entry.travelerId) === String(userId))
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

const getAllUsersWithDerivedFields = (store) =>
  store.users.map((user) => {
    const tripsBooked = store.bookings.filter(
      (booking) =>
        String(booking.travelerId) === String(user.id) &&
        booking.status !== 'REJECTED'
    ).length;

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: asRole(user.role),
      status: asStatus(user.status),
      tripsBooked,
      lastLogin: user.lastLogin || 'Never',
      mobileNumber: user.mobileNumber || '',
      avatar: user.avatar || buildAvatar(user.email),
    };
  });

const buildDemoToken = (user) => `demo-token-${user.id}`;

export const getDemoLoginHint = () => ({
  password: DEMO_PASSWORD,
});

export const listDemoAccounts = () => {
  const store = readStore();
  return getAllUsersWithDerivedFields(store).map((entry) => ({
    id: entry.id,
    name: entry.name,
    email: entry.email,
    role: entry.role,
    mobileNumber: entry.mobileNumber,
  }));
};

export const loginDemoUser = (email, password) => {
  const store = readStore();
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const user = store.users.find(
    (entry) => String(entry.email || '').trim().toLowerCase() === normalizedEmail
  );

  if (!user) {
    return {
      success: false,
      message: 'Demo account not found for this email.',
    };
  }

  if (String(user.password || '') !== String(password || '')) {
    return {
      success: false,
      message: 'Invalid password. Use the demo password shown on the login page.',
    };
  }

  if (asStatus(user.status) !== 'ACTIVE') {
    return {
      success: false,
      message: `This account is ${asStatus(user.status)}. Contact the admin demo account.`,
    };
  }

  user.lastLogin = new Date().toISOString();
  writeStore(store);

  return {
    success: true,
    payload: {
      token: buildDemoToken(user),
      user: sanitizeAuthUser(user),
    },
  };
};

export const signupDemoUser = ({ name, email, password, mobileNumber, role }) => {
  const store = readStore();
  const normalizedEmail = String(email || '').trim().toLowerCase();

  if (!normalizedEmail) {
    return {
      success: false,
      message: 'Email is required.',
    };
  }

  const exists = store.users.some(
    (entry) => String(entry.email || '').trim().toLowerCase() === normalizedEmail
  );
  if (exists) {
    return {
      success: false,
      message: 'An account with this email already exists.',
    };
  }

  const nextUserId = `usr-${nextCounter(store, 'user')}`;
  const user = {
    id: nextUserId,
    name: String(name || '').trim() || 'Traveler',
    email: normalizedEmail,
    password: String(password || '').trim() || DEMO_PASSWORD,
    mobileNumber: String(mobileNumber || '').trim(),
    role: asRole(role),
    status: 'ACTIVE',
    lastLogin: new Date().toISOString(),
    avatar: buildAvatar(normalizedEmail),
  };

  store.users.push(user);
  store.settingsByUserId[user.id] = {
    userId: user.id,
    name: user.name,
    email: user.email,
    mobileNumber: user.mobileNumber,
    avatar: user.avatar,
    preferredLanguage: 'English',
    preferredCurrency: 'INR',
    timeFormat: '12_HOUR',
    timeZone: 'Asia/Kolkata',
    emailNotificationsEnabled: true,
    smsNotificationsEnabled: true,
  };
  store.travelerNotificationsByUserId[user.id] = [];

  if (user.role === 'USER') {
    notifyTraveler(store, user.id, {
      type: 'SYSTEM',
      title: 'Welcome to Wanderwise',
      message: 'Your demo traveler account is ready.',
    });
  }

  writeStore(store);

  return {
    success: true,
    payload: {
      token: buildDemoToken(user),
      user: sanitizeAuthUser(user),
    },
  };
};

export const listAdminUsersDemo = () => {
  const store = readStore();
  return getAllUsersWithDerivedFields(store);
};

export const updateAdminUserRoleDemo = (id, role) => {
  const store = readStore();
  const user = getUserById(store, id);
  if (!user) {
    throw new Error('User not found.');
  }

  user.role = asRole(role);
  writeStore(store);
  return getAllUsersWithDerivedFields(store).find((entry) => String(entry.id) === String(id)) || null;
};

export const updateAdminUserStatusDemo = (id, status) => {
  const store = readStore();
  const user = getUserById(store, id);
  if (!user) {
    throw new Error('User not found.');
  }

  user.status = asStatus(status);
  writeStore(store);
  return getAllUsersWithDerivedFields(store).find((entry) => String(entry.id) === String(id)) || null;
};

export const deleteAdminUserDemo = (id) => {
  const store = readStore();
  const userId = String(id);
  const existingIndex = store.users.findIndex((entry) => String(entry.id) === userId);
  if (existingIndex < 0) {
    throw new Error('User not found.');
  }

  store.users.splice(existingIndex, 1);
  delete store.settingsByUserId[userId];
  delete store.travelerNotificationsByUserId[userId];
  store.bookings = store.bookings.filter((entry) => String(entry.travelerId) !== userId);
  store.payments = store.payments.filter((entry) => String(entry.travelerId) !== userId);
  store.trips = store.trips.filter((entry) => String(entry.travelerId) !== userId);
  writeStore(store);
};

export const getCurrentUserSettingsDemo = () => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('You need to log in again to view settings.');
  }

  const setting = store.settingsByUserId[userId];
  if (!setting) {
    const user = getUserById(store, userId);
    if (!user) {
      throw new Error('Unable to load settings.');
    }

    store.settingsByUserId[userId] = {
      userId: user.id,
      name: user.name,
      email: user.email,
      mobileNumber: user.mobileNumber || '',
      avatar: user.avatar || buildAvatar(user.email),
      preferredLanguage: 'English',
      preferredCurrency: 'INR',
      timeFormat: '12_HOUR',
      timeZone: 'Asia/Kolkata',
      emailNotificationsEnabled: true,
      smsNotificationsEnabled: true,
    };
    writeStore(store);
    return cloneDeep(store.settingsByUserId[userId]);
  }

  return cloneDeep(setting);
};

export const saveCurrentUserProfileDemo = ({ name, mobileNumber }) => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('Your session has expired. Please log in again.');
  }

  const user = getUserById(store, userId);
  if (!user) {
    throw new Error('User account not found.');
  }

  const setting = store.settingsByUserId[userId] || getCurrentUserSettingsDemo();
  setting.name = String(name || '').trim() || user.name;
  setting.mobileNumber = String(mobileNumber || '').trim();
  store.settingsByUserId[userId] = setting;

  user.name = setting.name;
  user.mobileNumber = setting.mobileNumber;

  store.bookings = store.bookings.map((entry) =>
    String(entry.travelerId) === userId
      ? {
          ...entry,
          travelerName: setting.name,
          travelerEmail: user.email,
        }
      : entry
  );

  store.payments = store.payments.map((entry) =>
    String(entry.travelerId) === userId
      ? {
          ...entry,
          travelerName: setting.name,
          travelerEmail: user.email,
        }
      : entry
  );

  writeStore(store);
  return cloneDeep(setting);
};

export const saveCurrentUserPreferencesDemo = ({
  preferredLanguage,
  preferredCurrency,
  timeFormat,
  timeZone,
}) => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('Your session has expired. Please log in again.');
  }

  const setting = store.settingsByUserId[userId] || getCurrentUserSettingsDemo();
  setting.preferredLanguage = String(preferredLanguage || 'English');
  setting.preferredCurrency = String(preferredCurrency || 'INR');
  setting.timeFormat = String(timeFormat || '12_HOUR');
  setting.timeZone = String(timeZone || 'Asia/Kolkata');
  store.settingsByUserId[userId] = setting;
  writeStore(store);
  return cloneDeep(setting);
};

export const saveCurrentUserNotificationsDemo = ({
  emailNotificationsEnabled,
  smsNotificationsEnabled,
}) => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('Your session has expired. Please log in again.');
  }

  const setting = store.settingsByUserId[userId] || getCurrentUserSettingsDemo();
  setting.emailNotificationsEnabled = Boolean(emailNotificationsEnabled);
  setting.smsNotificationsEnabled = Boolean(smsNotificationsEnabled);
  store.settingsByUserId[userId] = setting;
  writeStore(store);
  return cloneDeep(setting);
};

export const createTravelerBookingDemo = ({
  destination,
  country,
  travelDate,
  transportation,
  travelers,
  amountPerTraveler,
  currency = 'INR',
}) => {
  const store = readStore();
  const userId = getSessionUserId();
  const traveler = getUserById(store, userId);
  if (!traveler || traveler.role !== 'USER') {
    throw new Error('Only traveler accounts can create bookings.');
  }

  const bookingRecordId = nextCounter(store, 'bookingRecordId');
  const bookingId = `BK-${String(bookingRecordId).padStart(5, '0')}`;
  const travelerList = Array.isArray(travelers) ? travelers : [];
  const travelersCount = Math.max(1, travelerList.length || 1);
  const safeAmountPerTraveler = Math.max(0, Number(amountPerTraveler || 0));
  const totalAmount = safeAmountPerTraveler * travelersCount;

  const booking = {
    bookingRecordId,
    id: bookingId,
    travelerId: traveler.id,
    travelerName: traveler.name,
    travelerEmail: traveler.email,
    destination: String(destination || '').trim(),
    country: String(country || '').trim(),
    travelDate: toDateIso(travelDate || new Date().toISOString()),
    transportation: mapTransport(transportation),
    travelers: travelerList,
    travelersCount,
    amountPerTraveler: safeAmountPerTraveler,
    totalAmount,
    currency: String(currency || 'INR'),
    requestedAt: new Date().toISOString(),
    status: 'PENDING_PAYMENT',
    adminNote: '',
  };

  store.bookings.unshift(booking);
  notifyTraveler(store, traveler.id, {
    type: 'BOOKING',
    title: 'Booking Created',
    message: `${booking.id} created. Complete payment to submit for approval.`,
  });
  writeStore(store);
  return cloneDeep(booking);
};

export const processTravelerPaymentDemo = ({
  bookingRecordId,
  method,
  cardHolderName,
  cardNumber,
  upiId,
  bankReference,
}) => {
  const store = readStore();
  const userId = getSessionUserId();
  const traveler = getUserById(store, userId);
  if (!traveler || traveler.role !== 'USER') {
    throw new Error('Only traveler accounts can process payments.');
  }

  const booking = store.bookings.find(
    (entry) => Number(entry.bookingRecordId) === Number(bookingRecordId)
  );
  if (!booking) {
    throw new Error('Booking not found.');
  }

  if (String(booking.travelerId) !== String(traveler.id)) {
    throw new Error('You are not allowed to pay for this booking.');
  }

  const paymentRecordId = nextCounter(store, 'paymentRecordId');
  const payment = {
    paymentRecordId,
    id: `PMT-${String(paymentRecordId).padStart(5, '0')}`,
    bookingRecordId: booking.bookingRecordId,
    bookingId: booking.id,
    travelerId: traveler.id,
    travelerName: traveler.name,
    travelerEmail: traveler.email,
    method: String(method || 'CARD'),
    status: 'SUCCESS',
    amount: Number(booking.totalAmount || 0),
    currency: booking.currency || 'INR',
    paidAt: new Date().toISOString(),
    cardHolderName: cardHolderName || '',
    cardNumber: cardNumber || '',
    upiId: upiId || '',
    bankReference: bankReference || '',
  };

  booking.status = 'PENDING';
  booking.adminNote = '';

  createTripFromBooking(store, booking);
  store.payments.unshift(payment);

  notifyTraveler(store, traveler.id, {
    type: 'PAYMENT',
    title: 'Payment Successful',
    message: `${payment.id} paid successfully for booking ${booking.id}.`,
  });
  notifyTraveler(store, traveler.id, {
    type: 'BOOKING',
    title: 'Awaiting Admin Approval',
    message: `${booking.id} is pending admin approval.`,
  });

  writeStore(store);
  return cloneDeep(payment);
};

export const listAdminBookingsDemo = () => {
  const store = readStore();
  return cloneDeep(
    store.bookings.sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime())
  );
};

export const updateAdminBookingStatusDemo = ({ bookingRecordId, status, adminNote = '' }) => {
  const store = readStore();
  const booking = store.bookings.find(
    (entry) => Number(entry.bookingRecordId) === Number(bookingRecordId)
  );
  if (!booking) {
    throw new Error('Booking not found.');
  }

  const nextStatus = String(status || 'PENDING').toUpperCase();
  booking.status = nextStatus;
  booking.adminNote = String(adminNote || '').trim();

  const trip = store.trips.find(
    (entry) => Number(entry.bookingRecordId) === Number(booking.bookingRecordId)
  );
  if (trip) {
    trip.bookingStatus = nextStatus;
    trip.status = getTripStatusFromDates(trip.startDate, trip.endDate);
  }

  if (nextStatus === 'APPROVED') {
    notifyTraveler(store, booking.travelerId, {
      type: 'BOOKING',
      title: 'Booking Approved',
      message: `${booking.id} has been approved by admin.`,
    });
  }

  if (nextStatus === 'REJECTED') {
    notifyTraveler(store, booking.travelerId, {
      type: 'BOOKING',
      title: 'Booking Rejected',
      message: booking.adminNote || `${booking.id} was rejected by admin.`,
    });
  }

  writeStore(store);
  return cloneDeep(booking);
};

export const deleteAdminBookingDemo = (bookingRecordId) => {
  const store = readStore();
  const targetId = Number(bookingRecordId);
  const booking = store.bookings.find((entry) => Number(entry.bookingRecordId) === targetId);
  if (!booking) {
    throw new Error('Booking not found.');
  }

  store.bookings = store.bookings.filter((entry) => Number(entry.bookingRecordId) !== targetId);
  store.payments = store.payments.filter((entry) => Number(entry.bookingRecordId) !== targetId);
  store.trips = store.trips.filter((entry) => Number(entry.bookingRecordId) !== targetId);

  notifyTraveler(store, booking.travelerId, {
    type: 'BOOKING',
    title: 'Booking Removed',
    message: `${booking.id} was removed by admin.`,
  });

  writeStore(store);
};

export const listAdminPaymentsDemo = () => {
  const store = readStore();
  return cloneDeep(
    store.payments.sort((a, b) => new Date(b.paidAt).getTime() - new Date(a.paidAt).getTime())
  );
};

export const listTravelerTripsDemo = () => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('You need to log in again to view trips.');
  }
  return cloneDeep(getUserTrips(store, userId));
};

export const getTravelerTripDetailsDemo = (tripId) => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('You need to log in again to view trip details.');
  }

  const trip = store.trips.find(
    (entry) => String(entry.id) === String(tripId) && String(entry.travelerId) === String(userId)
  );
  if (!trip) {
    throw new Error('Trip not found.');
  }

  return cloneDeep(trip);
};

export const listTravelerNotificationsDemo = () => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    return [];
  }

  const list = store.travelerNotificationsByUserId[userId] || [];
  return cloneDeep(
    [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  );
};

export const markTravelerNotificationReadDemo = (notificationId) => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    throw new Error('You need to log in again.');
  }

  const list = store.travelerNotificationsByUserId[userId] || [];
  const index = list.findIndex((entry) => Number(entry.notificationId) === Number(notificationId));
  if (index < 0) {
    throw new Error('Notification not found.');
  }

  list[index] = { ...list[index], read: true };
  store.travelerNotificationsByUserId[userId] = list;
  writeStore(store);
  return cloneDeep(list[index]);
};

export const markAllTravelerNotificationsReadDemo = () => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    return [];
  }

  const list = (store.travelerNotificationsByUserId[userId] || []).map((entry) => ({
    ...entry,
    read: true,
  }));
  store.travelerNotificationsByUserId[userId] = list;
  writeStore(store);
  return cloneDeep(list);
};

export const deleteTravelerNotificationDemo = (notificationId) => {
  const store = readStore();
  const userId = getSessionUserId();
  if (!userId) {
    return;
  }

  const list = store.travelerNotificationsByUserId[userId] || [];
  store.travelerNotificationsByUserId[userId] = list.filter(
    (entry) => Number(entry.notificationId) !== Number(notificationId)
  );
  writeStore(store);
};

export const submitContactMessageDemo = ({ fullName, email, subject, message }) => {
  const store = readStore();
  const messageId = nextCounter(store, 'contactMessageId');
  const entry = {
    messageId,
    id: `MSG-${String(messageId).padStart(5, '0')}`,
    fullName: String(fullName || 'Website Visitor').trim() || 'Website Visitor',
    email: String(email || '').trim(),
    subject: String(subject || 'Inquiry').trim() || 'Inquiry',
    message: String(message || '').trim(),
    read: false,
    createdAt: new Date().toISOString(),
  };
  store.contactMessages.unshift(entry);
  writeStore(store);

  return {
    success: true,
    message: 'Thank you. Your inquiry has been sent.',
    data: cloneDeep(entry),
  };
};

export const listAdminContactMessagesDemo = () => {
  const store = readStore();
  return cloneDeep(
    store.contactMessages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  );
};

export const markAdminContactMessageReadDemo = (messageId) => {
  const store = readStore();
  const index = store.contactMessages.findIndex(
    (entry) => Number(entry.messageId) === Number(messageId)
  );
  if (index < 0) {
    throw new Error('Message not found.');
  }

  store.contactMessages[index] = {
    ...store.contactMessages[index],
    read: true,
  };
  writeStore(store);
  return cloneDeep(store.contactMessages[index]);
};

export const markAllAdminContactMessagesReadDemo = () => {
  const store = readStore();
  store.contactMessages = store.contactMessages.map((entry) => ({
    ...entry,
    read: true,
  }));
  writeStore(store);
  return cloneDeep(store.contactMessages);
};

export const deleteAdminContactMessageDemo = (messageId) => {
  const store = readStore();
  store.contactMessages = store.contactMessages.filter(
    (entry) => Number(entry.messageId) !== Number(messageId)
  );
  writeStore(store);
};

const buildExploreDestinations = () =>
  toursCatalog.slice(0, 8).map((entry) => ({
    destination: entry.destination,
    country: entry.country,
    imageUrl: entry.img,
    slug: entry.slug || slugify(entry.destination),
  }));

const buildSavedPlaces = (trips) => {
  const byDestination = new Map();
  trips.forEach((entry) => {
    const key = destinationKey(entry.destination, entry.country);
    if (!byDestination.has(key)) {
      byDestination.set(key, {
        destination: entry.destination,
        imageUrl: entry.imageUrl,
      });
    }
  });

  const topPlaces = Array.from(byDestination.values()).slice(0, 3);

  return {
    total: byDestination.size,
    topPlaces,
  };
};

export const getTravelerDashboardDemo = () => {
  const store = readStore();
  const userId = getSessionUserId();
  const user = getUserById(store, userId);
  if (!user || user.role !== 'USER') {
    throw new Error('Unable to load traveler dashboard.');
  }

  const trips = getUserTrips(store, user.id);
  const upcomingTrips = trips
    .filter((entry) => entry.status === 'Upcoming')
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const upcomingTrip = upcomingTrips[0] || null;
  const totalBudget = trips.reduce((sum, entry) => sum + Number(entry.budget?.total || 0), 0);
  const spentBudget = trips.reduce((sum, entry) => sum + Number(entry.budget?.spent || 0), 0);
  const remainingBudget = Math.max(0, totalBudget - spentBudget);

  const budgetActivities = (upcomingTrip?.itinerary || []).slice(0, 4).map((item, index) => ({
    day: item.day,
    title: item.title,
    date: addDays(upcomingTrip.startDate, index),
    location: `${upcomingTrip.destination}, ${upcomingTrip.country}`,
  }));

  return {
    travelerName: user.name,
    overview: {
      upcomingTrips: upcomingTrips.length,
      totalBudget,
      spentBudget,
      remainingBudget,
    },
    activeTrips: upcomingTrips.slice(0, 3).map((entry) => ({
      id: entry.id,
      destination: entry.destination,
      startDate: entry.startDate,
      endDate: entry.endDate,
    })),
    upcomingTrip: upcomingTrip
      ? {
          ...upcomingTrip,
          daysLeft: getDaysLeft(upcomingTrip.startDate),
          totalBudget: Number(upcomingTrip.budget?.total || 0),
          spentBudget: Number(upcomingTrip.budget?.spent || 0),
        }
      : null,
    savedPlaces: buildSavedPlaces(trips),
    exploreDestinations: buildExploreDestinations(),
    budgetActivities,
  };
};

const groupByMonthCounts = (entries, dateField) => {
  const buckets = [];
  for (let offset = 5; offset >= 0; offset -= 1) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - offset);
    buckets.push({
      key: `${date.getFullYear()}-${date.getMonth()}`,
      name: date.toLocaleDateString('en-US', { month: 'short' }),
      bookings: 0,
    });
  }

  const lookup = new Map(buckets.map((entry) => [entry.key, entry]));
  entries.forEach((entry) => {
    const parsed = new Date(entry[dateField]);
    if (Number.isNaN(parsed.getTime())) {
      return;
    }
    const key = `${parsed.getFullYear()}-${parsed.getMonth()}`;
    const bucket = lookup.get(key);
    if (bucket) {
      bucket.bookings += 1;
    }
  });
  return buckets;
};

export const getAdminDashboardOverviewDemo = () => {
  const store = readStore();
  if (getSessionUserRole() !== 'ADMIN') {
    throw new Error('Unable to load admin dashboard overview.');
  }

  const users = getAllUsersWithDerivedFields(store);
  const bookings = [...store.bookings];
  const payments = [...store.payments];
  const successfulPayments = payments.filter((entry) => entry.status === 'SUCCESS');
  const totalRevenue = successfulPayments.reduce((sum, entry) => sum + Number(entry.amount || 0), 0);

  const destinationStats = new Map();
  bookings.forEach((entry) => {
    const key = destinationKey(entry.destination, entry.country);
    if (!destinationStats.has(key)) {
      destinationStats.set(key, {
        city: entry.destination,
        country: entry.country,
        bookingsCount: 0,
      });
    }
    destinationStats.get(key).bookingsCount += 1;
  });

  const popularDestinations = Array.from(destinationStats.values())
    .sort((a, b) => b.bookingsCount - a.bookingsCount)
    .slice(0, 5)
    .map((entry) => {
      const tour = getTourDetails(entry.city, entry.country);
      return {
        ...entry,
        imageUrl:
          tour?.img ||
          'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=60',
      };
    });

  const pendingCount = bookings.filter((entry) => entry.status === 'PENDING').length;
  const failedPaymentsCount = payments.filter((entry) => entry.status === 'FAILED').length;
  const suspendedCount = users.filter((entry) => entry.status === 'SUSPENDED').length;

  const alerts = [];
  if (pendingCount > 0) {
    alerts.push({
      severity: 'HIGH',
      title: 'Pending booking approvals',
      message: `${pendingCount} booking request(s) are waiting for action.`,
    });
  }
  if (failedPaymentsCount > 0) {
    alerts.push({
      severity: 'MEDIUM',
      title: 'Failed payments',
      message: `${failedPaymentsCount} payment(s) failed and may require follow-up.`,
    });
  }
  if (suspendedCount > 0) {
    alerts.push({
      severity: 'INFO',
      title: 'Restricted users',
      message: `${suspendedCount} user account(s) are suspended.`,
    });
  }

  return {
    totals: {
      totalUsers: users.length,
      activeTrips: store.trips.filter((entry) => entry.status === 'Upcoming').length,
      totalBookings: bookings.length,
      totalRevenue,
    },
    bookingsOverview: groupByMonthCounts(bookings, 'requestedAt'),
    users: users.slice(0, 6),
    recentBookings: bookings
      .sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime())
      .slice(0, 6)
      .map((entry) => ({
        id: entry.id,
        travelerName: entry.travelerName,
        status: entry.status,
      })),
    budget: {
      spent: totalRevenue,
      target: 1500000,
      remaining: Math.max(0, 1500000 - totalRevenue),
    },
    systemAlerts: alerts,
    popularDestinations,
  };
};

export const getAdminRecommendationsDemo = () => {
  const store = readStore();
  if (getSessionUserRole() !== 'ADMIN') {
    throw new Error('Unable to load recommendations.');
  }

  const bookings = [...store.bookings];
  const payments = [...store.payments];
  const successfulPayments = payments.filter((entry) => entry.status === 'SUCCESS');

  const destinationCounts = new Map();
  bookings.forEach((entry) => {
    const key = destinationKey(entry.destination, entry.country);
    if (!destinationCounts.has(key)) {
      destinationCounts.set(key, {
        destination: entry.destination,
        country: entry.country,
        requests: 0,
        approved: 0,
      });
    }
    const stats = destinationCounts.get(key);
    stats.requests += 1;
    if (entry.status === 'APPROVED') {
      stats.approved += 1;
    }
  });

  const sortedDestinations = Array.from(destinationCounts.values()).sort(
    (a, b) => b.requests - a.requests
  );
  const topDestination = sortedDestinations[0];
  const lowDemandDestination = sortedDestinations[sortedDestinations.length - 1];

  const destinationRecommendations = [];
  if (topDestination) {
    destinationRecommendations.push({
      id: 'rec-destination-top',
      severity: 'MEDIUM',
      title: `Scale demand for ${topDestination.destination}`,
      insight: `${topDestination.requests} booking request(s) indicate high demand.`,
      action: 'Increase inventory and highlight this destination on the homepage.',
      metricLabel: 'Requests',
      metricValue: topDestination.requests,
    });
  }
  if (lowDemandDestination && lowDemandDestination !== topDestination) {
    destinationRecommendations.push({
      id: 'rec-destination-low',
      severity: 'LOW',
      title: `Boost visibility for ${lowDemandDestination.destination}`,
      insight: `Only ${lowDemandDestination.requests} request(s) recorded recently.`,
      action: 'Run a limited-time campaign with discounted add-ons.',
      metricLabel: 'Requests',
      metricValue: lowDemandDestination.requests,
    });
  }

  const pendingPayments = payments.filter((entry) => entry.status === 'PENDING').length;
  const refundedPayments = payments.filter((entry) => entry.status === 'REFUNDED').length;
  const averageTicket =
    successfulPayments.length > 0
      ? Math.round(
          successfulPayments.reduce((sum, entry) => sum + Number(entry.amount || 0), 0) /
            successfulPayments.length
        )
      : 0;

  const pricingRecommendations = [
    {
      id: 'rec-pricing-ticket',
      severity: 'INFO',
      title: 'Monitor average ticket size',
      insight: `Average successful payment value is INR ${averageTicket.toLocaleString('en-IN')}.`,
      action: 'Test premium bundles on high-performing destinations.',
      metricLabel: 'Average Ticket',
      metricValue: `INR ${averageTicket.toLocaleString('en-IN')}`,
    },
  ];

  if (pendingPayments > 0) {
    pricingRecommendations.push({
      id: 'rec-pricing-pending',
      severity: 'HIGH',
      title: 'Recover pending payments',
      insight: `${pendingPayments} payment(s) are still pending.`,
      action: 'Trigger reminder notifications with one-click checkout link.',
      metricLabel: 'Pending Payments',
      metricValue: pendingPayments,
    });
  }
  if (refundedPayments > 0) {
    pricingRecommendations.push({
      id: 'rec-pricing-refunds',
      severity: 'MEDIUM',
      title: 'Reduce refund pressure',
      insight: `${refundedPayments} payment(s) were refunded.`,
      action: 'Review rejection reasons and tighten pre-payment validation.',
      metricLabel: 'Refunded Payments',
      metricValue: refundedPayments,
    });
  }

  const monthBuckets = groupByMonthCounts(bookings, 'requestedAt');
  const peakBucket = [...monthBuckets].sort((a, b) => b.bookings - a.bookings)[0];
  const lowBucket = [...monthBuckets].sort((a, b) => a.bookings - b.bookings)[0];
  const timingRecommendations = [
    {
      id: 'rec-timing-peak',
      severity: 'LOW',
      title: `Prepare campaigns before ${peakBucket?.name || 'peak month'}`,
      insight: `${peakBucket?.bookings || 0} booking(s) observed in ${peakBucket?.name || 'the busiest month'}.`,
      action: 'Launch marketing pushes 3-4 weeks before the expected peak.',
      metricLabel: 'Peak Month',
      metricValue: `${peakBucket?.name || 'N/A'} (${peakBucket?.bookings || 0})`,
    },
    {
      id: 'rec-timing-low',
      severity: 'INFO',
      title: `Use offers during ${lowBucket?.name || 'slow month'}`,
      insight: `${lowBucket?.bookings || 0} booking(s) observed in ${lowBucket?.name || 'the slowest month'}.`,
      action: 'Activate seasonal offers and remarketing campaigns.',
      metricLabel: 'Low Month',
      metricValue: `${lowBucket?.name || 'N/A'} (${lowBucket?.bookings || 0})`,
    },
  ];

  return {
    summary: {
      totalRecommendations:
        destinationRecommendations.length + pricingRecommendations.length + timingRecommendations.length,
      destinationRecommendations: destinationRecommendations.length,
      pricingRecommendations: pricingRecommendations.length,
      timingRecommendations: timingRecommendations.length,
    },
    destinationRecommendations,
    pricingRecommendations,
    timingRecommendations,
    generatedAt: new Date().toISOString(),
  };
};


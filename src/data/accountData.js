const accountData = {
  id: "USR001",

  fullName: "Suresh Kumar",

  email: "sureshkumar@gmail.com",

  phone: "+91 9876543210",

  city: "Chennai, Tamil Nadu",

  memberSince: "15 March 2024",

  profileImage: "",

  membershipLevel: "Gold Member",

  rewardPoints: 2450,

  totalBookings: 12,

  totalSpent: 125000,

  upcomingBookings: 5,

  completedBookings: 6,

  cancelledBookings: 1,

  preferences: {
    emailAlerts: true,
    smsAlerts: true,
    promotionalEmails: false,
    darkMode: false,
  },

  savedGuests: [
    {
      id: 1,
      name: "Priya Kumar",
      relation: "Spouse",
    },
    {
      id: 2,
      name: "Rahul Kumar",
      relation: "Child",
    },
  ],

  recentActivity: [
    {
      id: 1,
      activity: "Booked Deluxe Ocean View Room",
      date: "20 Jun 2026",
    },
    {
      id: 2,
      activity: "Earned 500 Reward Points",
      date: "15 Jun 2026",
    },
    {
      id: 3,
      activity: "Updated Profile Information",
      date: "10 Jun 2026",
    },
  ],
};

export default accountData;
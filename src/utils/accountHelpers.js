// Get Membership Badge Color
export const getMembershipColor = (membershipLevel) => {
  switch (membershipLevel) {
    case "Platinum Member":
      return "#8e44ad";

    case "Gold Member":
      return "#d4af37";

    case "Silver Member":
      return "#95a5a6";

    case "Bronze Member":
      return "#cd7f32";

    default:
      return "#d4af37";
  }
};

// Calculate Profile Completion
export const getProfileCompletion = (user) => {
  const fields = [
    user.fullName,
    user.email,
    user.phone,
    user.city,
    user.memberSince,
  ];

  const completedFields = fields.filter(
    (field) => field && field.trim() !== ""
  ).length;

  return Math.round(
    (completedFields / fields.length) * 100
  );
};

// Format Currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format Reward Points
export const formatRewardPoints = (points) => {
  return points.toLocaleString("en-IN");
};

// Format Member Since Date
export const formatMemberSince = (date) => {
  const memberDate = new Date(date);

  return memberDate.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

// Get Next Membership Level
export const getNextMembershipLevel = (
  currentLevel
) => {
  switch (currentLevel) {
    case "Bronze Member":
      return "Silver Member";

    case "Silver Member":
      return "Gold Member";

    case "Gold Member":
      return "Platinum Member";

    default:
      return "Platinum Member";
  }
};

// Membership Progress
export const getMembershipProgress = (
  rewardPoints
) => {
  if (rewardPoints >= 10000) {
    return 100;
  }

  return Math.min(
    (rewardPoints / 10000) * 100,
    100
  );
};

// Get Membership Status
export const getMembershipLevel = (
  rewardPoints
) => {
  if (rewardPoints >= 10000) {
    return "Platinum Member";
  }

  if (rewardPoints >= 5000) {
    return "Gold Member";
  }

  if (rewardPoints >= 2000) {
    return "Silver Member";
  }

  return "Bronze Member";
};

// Validate Email
export const validateEmail = (email) => {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
};

// Validate Phone Number
export const validatePhone = (phone) => {
  const phoneRegex =
    /^[6-9]\d{9}$/;

  return phoneRegex.test(phone);
};

// Validate Password
export const validatePassword = (
  password
) => {
  return password.length >= 8;
};

// Update Profile
export const updateUserProfile = (
  currentUser,
  updatedData
) => {
  return {
    ...currentUser,
    ...updatedData,
  };
};

// Get User Initials
export const getUserInitials = (
  fullName
) => {
  if (!fullName) return "U";

  return fullName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Get Account Statistics
export const getAccountStatistics = (
  userData
) => {
  return {
    totalBookings:
      userData.totalBookings || 0,

    upcomingBookings:
      userData.upcomingBookings || 0,

    completedBookings:
      userData.completedBookings || 0,

    cancelledBookings:
      userData.cancelledBookings || 0,

    rewardPoints:
      userData.rewardPoints || 0,

    totalSpent:
      userData.totalSpent || 0,
  };
};

// Save User To LocalStorage
export const saveUserData = (
  userData
) => {
  localStorage.setItem(
    "currentUser",
    JSON.stringify(userData)
  );
};

// Get User From LocalStorage
export const getUserData = () => {
  const user =
    localStorage.getItem("currentUser");

  return user
    ? JSON.parse(user)
    : null;
};
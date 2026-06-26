import {
  FiAward,
  FiTrendingUp,
  FiClock
} from "react-icons/fi";

import { MdRoomService } from "react-icons/md";

const benefitsData = [
  {
    id: 1,
    icon: <FiAward />,
    title: "Best Price Guarantee",
    description:
      "Get the best rates only on our official website.",
  },

  {
    id: 2,
    icon: <FiTrendingUp />,
    title: "Free Room Upgrade",
    description:
      "Enjoy complimentary room upgrades.",
  },

  {
    id: 3,
    icon: <FiClock />,
    title: "Late Check-Out",
    description:
      "Relax more with complimentary late check-out.",
  },

  {
    id: 4,
    icon: <MdRoomService />,
    title: "Complimentary Breakfast",
    description:
      "Start your day with a delicious breakfast.",
  },
];

export default benefitsData;


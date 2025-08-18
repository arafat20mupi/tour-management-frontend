import Profile from "@/pages/Profile";
import Bookings from "@/pages/User/Bookings";
import { ISidebarItem } from "@/types";

export const userSidebarItems: ISidebarItem[] = [
  {
    title: "History",
    items: [
      {
        title: "Bookings",
        url: "/user/bookings",
        component: Bookings,
      },
      {
        title: "My Profile",
        url: "/user/me",
        component: Profile,
      },
    ],
  },
];

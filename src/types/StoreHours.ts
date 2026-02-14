import Time from "./Time";
import WeekDay from "./WeekDay";

export type StoreHours = {
  day: WeekDay;
  label: string;
  openingTime: Time;
  closingTime: Time;
  closed: boolean;
};

export const storeHours: StoreHours[] = [
  {
    day: 0,
    label: "Sunday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 1,
    label: "Monday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 2,
    label: "Tuesday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 3,
    label: "Wednesday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 4,
    label: "Thursday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 5,
    label: "Friday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 6,
    label: "Saturday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 18, minute: 0 },
    closed: false,
  },
];

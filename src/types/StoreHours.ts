import Time from "./Time";
import WeekDay from "./WeekDay";

type StoreHours = {
  day: WeekDay;
  label: string;
  openingTime: Time;
  closingTime: Time;
  closed: boolean;
};

export const storeHours: StoreHours[] = [
  {
    day: 0,
    label: "sunday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 1,
    label: "monday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 2,
    label: "tuesday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 3,
    label: "wednesday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 4,
    label: "thursday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 5,
    label: "friday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
  {
    day: 6,
    label: "saturday",
    openingTime: { hour: 11, minute: 0 },
    closingTime: { hour: 21, minute: 0 },
    closed: false,
  },
];

export const getStoreHoursMetadata = () => {};

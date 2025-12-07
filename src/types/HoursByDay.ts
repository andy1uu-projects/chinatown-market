import Time from "./Time";
import WeekDay from "./WeekDay";

type HoursByDay = {
  day: WeekDay;
  label: string;
  openingTime: Time;
  closingTime: Time;
  closed: boolean;
};

export default HoursByDay;

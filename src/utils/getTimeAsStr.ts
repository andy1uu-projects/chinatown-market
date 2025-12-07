import Time from "@/types/Time";

export const getTimeAsStr = (time: Time): string => {
  const timeAsDate = new Date();

  timeAsDate.setHours(time.hour, time.minute);

  const timeAsStr = timeAsDate.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
  return timeAsStr;
};

export const getTimeAs24HStr = (time: Time): string => {
  const hour = String(time.hour).padStart(2, "0");
  const minute = String(time.minute).padStart(2, "0");

  return `${hour}:${minute}`;
};

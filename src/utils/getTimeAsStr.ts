import Time from "@/types/Time";

const getTimeAsStr = (time: Time): string => {
  const timeAsDate = new Date();

  timeAsDate.setHours(time.hour, time.minute);

  const timeAsStr = timeAsDate.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
  return timeAsStr;
};

export default getTimeAsStr;

import HoursByDay from "@/types/HoursByDay";
import getTimeAsStr from "@/utils/getTimeAsStr";
import React, { useState, useEffect } from "react";

const StoreStatus = ({
  mainClassName,
  hoursByDay,
}: {
  mainClassName: string;
  hoursByDay: HoursByDay[];
}) => {
  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(false);
  const [todayHours, setTodayHours] = useState<HoursByDay | undefined>({
    day: 0,
    label: "Sunday",
    openingTime: { hour: 0, minute: 0 },
    closingTime: { hour: 0, minute: 0 },
    closed: false,
  });
  const [tomorrowHours, setTomorrowHours] = useState<HoursByDay | undefined>({
    day: 0,
    label: "Sunday",
    openingTime: { hour: 0, minute: 0 },
    closingTime: { hour: 0, minute: 0 },
    closed: false,
  });

  useEffect(() => {
    const checkStoreStatus = () => {
      console.log("Checking store status...");

      const currentTime = new Date();
      const today = currentTime.getDay();
      const currentTimeInMinutes =
        currentTime.getHours() * 60 + currentTime.getMinutes();

      const todayStoreHours = hoursByDay.find(
        (currentHoursByDay) => currentHoursByDay.day === today,
      );
      const tomorrowStoreHours = hoursByDay.find(
        (currentHoursByDay) =>
          currentHoursByDay.day === (today + 1) % hoursByDay.length,
      );

      setTodayHours(todayStoreHours);
      setTomorrowHours(tomorrowStoreHours);

      if (todayStoreHours && !todayStoreHours.closed) {
        const openingTime =
          todayStoreHours.openingTime.hour * 60 +
          todayStoreHours.openingTime.minute;
        const closingTime =
          todayStoreHours.closingTime.hour * 60 +
          todayStoreHours.closingTime.minute;

        setIsStoreOpen(
          currentTimeInMinutes >= openingTime &&
            currentTimeInMinutes < closingTime,
        );
      } else {
        setIsStoreOpen(false);
      }
    };

    checkStoreStatus();

    const intervalId = setInterval(checkStoreStatus, 60000);

    return () => clearInterval(intervalId);
  }, [hoursByDay]);
  return (
    <div
      className={`${mainClassName} flex items-center justify-center gap-2 text-center`}>
      <div
        className={`text-light flex w-fit rounded-full px-2 py-1 font-semibold ${isStoreOpen ? "bg-open" : "bg-primary"}`}>
        {isStoreOpen ? "Open Now" : "Closed Now"}
      </div>{" "}
      {isStoreOpen
        ? "Closes At " + getTimeAsStr(todayHours.closingTime)
        : "Opens at " + getTimeAsStr(tomorrowHours.openingTime)}
    </div>
  );
};

export default StoreStatus;

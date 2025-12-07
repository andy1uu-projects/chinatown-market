import React, { useEffect, useState } from "react";

import { StoreHours } from "@/types/StoreHours";
import { getTimeAsStr } from "@/utils/getTimeAsStr";

const StoreStatus = ({
  mainClassName,
  storeHours,
}: {
  mainClassName: string;
  storeHours: StoreHours[];
}) => {
  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(false);
  const [todayHours, setTodayHours] = useState<StoreHours | undefined>({
    day: 0,
    label: "Sunday",
    openingTime: { hour: 0, minute: 0 },
    closingTime: { hour: 0, minute: 0 },
    closed: false,
  });
  const [tomorrowHours, setTomorrowHours] = useState<StoreHours | undefined>({
    day: 0,
    label: "Sunday",
    openingTime: { hour: 0, minute: 0 },
    closingTime: { hour: 0, minute: 0 },
    closed: false,
  });

  useEffect(() => {
    const checkStoreStatus = () => {
      const currentTime = new Date();
      const today = currentTime.getDay();
      const currentTimeInMinutes =
        currentTime.getHours() * 60 + currentTime.getMinutes();

      const todayStoreHours = storeHours.find(
        (currentHoursByDay) => currentHoursByDay.day === today,
      );
      const tomorrowStoreHours = storeHours.find(
        (currentHoursByDay) =>
          currentHoursByDay.day === (today + 1) % storeHours.length,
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
  }, [storeHours]);
  return (
    <div
      className={`${mainClassName} flex items-center justify-center gap-2 text-center`}>
      <div
        className={`text-light flex w-fit rounded-full px-2 py-1 font-semibold ${isStoreOpen ? "bg-open" : "bg-secondary"}`}>
        {isStoreOpen ? "Open Now" : "Closed Now"}
      </div>
      {isStoreOpen
        ? "Closes At " + getTimeAsStr(todayHours.closingTime)
        : "Opens at " + getTimeAsStr(tomorrowHours.openingTime)}
    </div>
  );
};

export default StoreStatus;

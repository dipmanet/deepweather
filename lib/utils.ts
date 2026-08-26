import { ISODateString } from "@/types/weather";

export const getLocalISOString = (now = new Date()) => {
  // Get the timezone offset in minutes, convert it to milliseconds
  const offsetInMilliseconds = now.getTimezoneOffset() * 60 * 1000;
  // Adjust the date to your local time zone
  const localTime = new Date(now.getTime() - offsetInMilliseconds);

  // Return the ISO string of the local time
  return `${localTime.toISOString().slice(0, 19)}+05:45`; // Remove the 'Z' and milliseconds
};

export const getApiTimeStamp = (time: ISODateString) =>
  `${time}`.replace(/[-:T]/g, "")?.slice(0, 12);

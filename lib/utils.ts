export const getLocalISOString = (now = new Date()) => {
  // Get the timezone offset in minutes, convert it to milliseconds
  const offsetInMilliseconds = now.getTimezoneOffset() * 60 * 1000;
  // Adjust the date to your local time zone
  const localTime = new Date(now.getTime() - offsetInMilliseconds);

  // Return the ISO string of the local time
  return `${localTime.toISOString().slice(0, 19)}+05:45`; // Remove the 'Z' and milliseconds
};

export const getTimes = (
  start,
  length,
  step = 60 * 60 * 1000,
  isoformat = false,
) =>
  Array.from({ length }, (_, index) => {
    const time = new Date(start.getTime() + index * step);
    return !isoformat ? time : getLocalISOString(time);
  });

export const getApiTimeStamp = (time) =>
  `${time}`.replace(/[-:T]/g, "")?.slice(0, 12);

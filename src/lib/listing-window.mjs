export const listingPageSize = 10;

const dayInMilliseconds = 24 * 60 * 60 * 1000;

/** @param {Date} date */
export function archiveTime(date) {
  return date.getTime() + dayInMilliseconds;
}

import lastTwelveMonthsDates from './lastTwelveMonthsDates';
import { months } from '../monthsData';

/* Extracting twelve months of data and formatting it into a google-chart readable array */

const extractTwelveMonthsData = (targetArray, data) => {
  const dates = lastTwelveMonthsDates();

  let possibleDays = [];
  for (let i = 31; i > 0; i--) {
    possibleDays.push(i);
  }
  dates.forEach(date => {
    for (const day of possibleDays) {
      const possibleDate = data[`${date}-${day}`];
      if (possibleDate) {
        const monthName = `${months[date.slice(-2) - 1]} ${date.slice(0, 4)}`;
        const highPrice = +possibleDate['2. high'];
        const lowPrice = +possibleDate['3. low'];
        targetArray.push([monthName, highPrice, lowPrice]);
        break;
      }
    }
  });
  return targetArray;
};

export default extractTwelveMonthsData;

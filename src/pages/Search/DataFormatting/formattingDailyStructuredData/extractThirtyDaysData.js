import lastThirtyDaysDates from './lastThirtyDaysDates';
import { months } from '../monthsData';

/* Extracting thirty days of data and formatting it into a google-chart readable array */

const extractThirtyDaysData = (targetArray, data) => {
  const days = lastThirtyDaysDates();

  days.forEach(day => {
    if (data[day]) {
      const month = months[day.slice(5, 7) - 1];
      const currentDay = day.slice(8, 10);
      const highPrice = +data[day]['2. high'];
      const lowPrice = +data[day]['3. low'];
      targetArray.push([month + currentDay, highPrice, lowPrice]);
    }
  });

  return targetArray;
};

export default extractThirtyDaysData;

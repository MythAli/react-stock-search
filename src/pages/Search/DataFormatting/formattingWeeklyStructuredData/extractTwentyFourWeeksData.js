import lastTwentyFourWeeks from './lastTwentyFourWeeks';

/* Extracting twenty four weeks of data and formatting it into a google-table readable array */

const extractTwentyFourWeeksData = (targetArray, data) => {
  const dates = lastTwentyFourWeeks(data);

  dates.forEach(date => {
    if (data[date]) {
      targetArray.push([date, data[date].SMA]);
    }
  });
  return targetArray;
};

export default extractTwentyFourWeeksData;

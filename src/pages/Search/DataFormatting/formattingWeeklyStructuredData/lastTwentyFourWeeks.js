/* Generating the yyyy-mm-dd dates for the last 24 weeks that correspond with expected SMA Data */

const lastTwentyFourWeeks = data => {
  const date = new Date();

  // Finding the date of the nearest week that contains data:
  const possibleDates = [];
  for (let i = 0; i < 7; i++) {
    const changingDate = date.toISOString().slice(0, 10);
    possibleDates.push(changingDate);
    date.setDate(date.getDate() - 1);
  }

  let targetDate;
  for (const possibleDate of possibleDates) {
    if (data[possibleDate]) {
      targetDate = new Date(possibleDate);
      break;
    }
  }

  // The date of 24 weeks before the target date:
  const twentyFourWeeksAgo = new Date(targetDate);
  twentyFourWeeksAgo.setDate(twentyFourWeeksAgo.getDate() - 168);

  // Generating the dates:
  const props = [];
  while (
    twentyFourWeeksAgo.toISOString().slice(0, 10) !==
    targetDate.toISOString().slice(0, 10)
  ) {
    props.push(twentyFourWeeksAgo.toISOString().slice(0, 10));
    twentyFourWeeksAgo.setDate(twentyFourWeeksAgo.getDate() + 7);
  }
  props.push(twentyFourWeeksAgo.toISOString().slice(0, 10));
  return props;
};

export default lastTwentyFourWeeks;

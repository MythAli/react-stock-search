/* Generating the yyyy-mm dates for the last 12 months  */

const lastTwelveMonthsDates = () => {
  const date = new Date();
  const currentMonth = date.toISOString().slice(0, 7);

  date.setMonth(date.getMonth() - 12);

  const props = [];
  while (date.toISOString().slice(0, 7) !== currentMonth) {
    props.push(date.toISOString().slice(0, 7));
    date.setMonth(date.getMonth() + 1);
  }
  return props;
};

export default lastTwelveMonthsDates;

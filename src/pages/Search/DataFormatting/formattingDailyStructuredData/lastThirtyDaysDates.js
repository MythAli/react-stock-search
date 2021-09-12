/* Generating the yyyy-mm-dd dates for the last 30 days  */

const lastThirtyDaysDates = () => {
  const date = new Date();
  const todaysDate = date.toISOString().slice(0, 10);

  date.setDate(date.getDate() - 31);

  const props = [];
  while (date.toISOString().slice(0, 10) !== todaysDate) {
    props.push(date.toISOString().slice(0, 10));
    date.setDate(date.getDate() + 1);
  }

  return props;
};

export default lastThirtyDaysDates;

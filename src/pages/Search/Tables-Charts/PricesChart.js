import Chart from 'react-google-charts';

import extractTwelveMonthsData from '../DataFormatting/formattingMonthlyStructuredData/extractTwelveMonthsData';
import extractThirtyDaysData from '../DataFormatting/formattingDailyStructuredData/extractThirtyDaysData';

const PricesChart = ({ data, timeFormat }) => {
  const { pricesData, companyName } = data;
  const { prices } = pricesData;

  const hAxisTitle = timeFormat === 'Monthly' ? 'Months' : 'Days';
  let formattedPrices = [[hAxisTitle, 'Highest', 'Lowest']];

  if (timeFormat === 'Monthly') {
    extractTwelveMonthsData(formattedPrices, prices);
  }

  if (timeFormat === 'Daily') {
    extractThirtyDaysData(formattedPrices, prices);
  }

  return (
    <div style={{ width: '100%', backgroundColor: 'yellow' }}>
      <Chart
        style={{ margin: 'auto' }}
        width={1800}
        height={600}
        chartType='ColumnChart'
        loader={<div>Loading Chart</div>}
        data={formattedPrices}
        options={{
          title: `${companyName || 'Company'}'s ${
            timeFormat === 'Monthly' ? 'last year' : 'previous thirty days'
          } prices`,
          chartArea: { width: '85%' },
          hAxis: {
            title: hAxisTitle,
            minValue: 0,
          },
          vAxis: {
            title: 'Prices',
          },
        }}
        legendToggle
      />
    </div>
  );
};

export default PricesChart;

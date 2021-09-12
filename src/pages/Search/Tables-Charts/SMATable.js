import Chart from 'react-google-charts';

import extractTwentyFourWeeksData from '../DataFormatting/formattingWeeklyStructuredData/extractTwentyFourWeeksData';
import TableStyle from './TableStyle';

const SMATable = ({ data }) => {
  const { sMAData, companyName } = data;
  const { sMAAnalysis } = sMAData;

  const formattedSMAs = [
    [
      { type: 'string', label: 'Date' },
      { type: 'string', label: 'Simple Moving Average (SMA)' },
    ],
  ];

  extractTwentyFourWeeksData(formattedSMAs, sMAAnalysis);

  return (
    <TableStyle height='150rem'>
      <h1>{companyName}'s Last 24 weeks of SMA Data </h1>
      <Chart
        chartType='Table'
        loader={<div>Loading Chart</div>}
        data={formattedSMAs}
        options={{
          showRowNumber: true,
        }}
        rootProps={{ 'data-testid': '1' }}
      />
    </TableStyle>
  );
};

export default SMATable;

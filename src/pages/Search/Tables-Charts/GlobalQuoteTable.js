import Chart from 'react-google-charts';

import TableStyle from './TableStyle';

const GlobalQuoteTable = ({ data }) => {
  const { globalQuoteData, companyName } = data;
  const { globalQuote } = globalQuoteData;

  const formattedGlobalQuote = [
    [
      { type: 'string', label: 'Title' },
      { type: 'string', label: 'Value' },
    ],
  ];

  for (const prop in globalQuote) {
    const name = prop.slice(4);
    const value = globalQuote[prop];
    formattedGlobalQuote.push([name, value]);
  }

  return (
    <TableStyle height='70rem'>
      <h1>Global Quote for {companyName}</h1>
      <Chart
        chartType='Table'
        loader={<div>Loading Chart</div>}
        data={formattedGlobalQuote}
        options={{
          showRowNumber: true,
        }}
        rootProps={{ 'data-testid': '1' }}
      />
    </TableStyle>
  );
};

export default GlobalQuoteTable;

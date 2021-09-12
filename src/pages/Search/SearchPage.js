import { useState } from 'react';
import { useSelector } from 'react-redux';

import SearchForm from './SearchForm/SearchForm';
import PricesChart from './Tables-Charts/PricesChart';
import GlobalQuoteTable from './Tables-Charts/GlobalQuoteTable';
import SMATable from './Tables-Charts/SMATable';
import { fetchPrices, fetchQuote, fetchSMA } from '../../axios/requests';
import SearchPageStyle from './SearchPageStyle';

const SearchPage = () => {
  // Fetched data states
  const [timeSeriesDailyData, settimeSeriesDailyData] = useState(null);
  const [timeSeriesMonthlyData, setTimeSeriesMonthlyData] = useState(null);
  const [globalQuote, setGlobalQuote] = useState(null);
  const [sMAAnalysisData, setSMAAnalysisData] = useState(null);

  const key =
    useSelector(state => state.key.key) ||
    localStorage.getItem('alphaVantageKey');

  // Setting states for the fetched data:
  const showCompanyDataHandler = async (companyName, symbol) => {
    // Fetching Daily Prices:
    const timeSeriesDailyDataRequest = await fetchPrices(key, symbol, 'DAILY');
    settimeSeriesDailyData({
      companyName,
      pricesData: timeSeriesDailyDataRequest,
    });

    // Fetching Monthly Prices:
    const timeSeriesMonthlyDataRequest = await fetchPrices(
      key,
      symbol,
      'MONTHLY',
    );
    setTimeSeriesMonthlyData({
      companyName,
      pricesData: timeSeriesMonthlyDataRequest,
    });

    // Fetching Global Quote:
    const globalQuoteRequest = await fetchQuote(key, symbol);
    setGlobalQuote({ companyName, globalQuoteData: globalQuoteRequest });

    // Fetching SMA Analysis:
    const sMAAnalysisRequest = await fetchSMA(key, symbol);
    setSMAAnalysisData({ companyName, sMAData: sMAAnalysisRequest });
  };

  return (
    <SearchPageStyle>
      <SearchForm
        className='search-form'
        onCompanySelect={showCompanyDataHandler}
      />
      {timeSeriesDailyData && (
        <PricesChart data={timeSeriesDailyData} timeFormat='Daily' />
      )}
      {timeSeriesMonthlyData && (
        <PricesChart data={timeSeriesMonthlyData} timeFormat='Monthly' />
      )}
      {globalQuote && <GlobalQuoteTable data={globalQuote} />}
      {sMAAnalysisData && <SMATable data={sMAAnalysisData} />}
    </SearchPageStyle>
  );
};

export default SearchPage;

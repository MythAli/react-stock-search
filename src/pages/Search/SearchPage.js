import { Fragment, useState } from 'react';
import { useSelector } from 'react-redux';

import SearchForm from './SearchForm/SearchForm';
import PricesChart from './Tables-Charts/PricesChart';
import GlobalQuoteTable from './Tables-Charts/GlobalQuoteTable';
import SMATable from './Tables-Charts/SMATable';
import Overlay from '../../components/UI/Overlay';
import { fetchPrices, fetchQuote, fetchSMA } from '../../axios/requests';
import SearchPageStyle from './SearchPageStyle';

const SearchPage = () => {
  // Fetched data states
  const [timeSeriesDailyData, settimeSeriesDailyData] = useState(null);
  const [timeSeriesMonthlyData, setTimeSeriesMonthlyData] = useState(null);
  const [globalQuote, setGlobalQuote] = useState(null);
  const [sMAAnalysisData, setSMAAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const key =
    useSelector(state => state.key.key) ||
    localStorage.getItem('alphaVantageKey');

  // Setting states for the fetched data:
  const showCompanyDataHandler = async (companyName, symbol) => {
    setIsLoading(() => true);

    // Fetching Daily Prices:
    const timeSeriesDailyDataRequest = await fetchPrices(key, symbol, 'DAILY');
    if (timeSeriesDailyDataRequest.error) {
      return setErrorMessage(timeSeriesDailyDataRequest.error);
    }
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
    if (timeSeriesMonthlyDataRequest.error) {
      return setErrorMessage(timeSeriesMonthlyDataRequest.error);
    }
    setTimeSeriesMonthlyData({
      companyName,
      pricesData: timeSeriesMonthlyDataRequest,
    });

    // Fetching Global Quote:
    const globalQuoteRequest = await fetchQuote(key, symbol);
    if (globalQuoteRequest.error) {
      return setErrorMessage(globalQuoteRequest.error);
    }
    setGlobalQuote({ companyName, globalQuoteData: globalQuoteRequest });

    // Fetching SMA Analysis:
    const sMAAnalysisRequest = await fetchSMA(key, symbol);
    if (sMAAnalysisRequest.error) {
      return setErrorMessage(sMAAnalysisRequest.error);
    }
    setSMAAnalysisData({ companyName, sMAData: sMAAnalysisRequest });
    setIsLoading(() => false);
  };

  return (
    <SearchPageStyle>
      {errorMessage ? (
        <div className='message'>
          <h1>Message</h1>
          <p>{errorMessage}</p>
        </div>
      ) : (
        <Fragment>
          {isLoading && <Overlay />}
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
        </Fragment>
      )}
    </SearchPageStyle>
  );
};

export default SearchPage;

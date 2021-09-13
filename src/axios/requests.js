import axios from './axios';

// Get request for query data:
export const queryGet = async ({ queryParams, config }) => {
  const response = await axios.get('/query', {
    params: queryParams,
    config,
  });
  if (response.data.Note) {
    return { error: response.data.Note };
  }

  if (response.data.Information) {
    return { error: response.data.Information };
  }

  if (response.data['Error Message']) {
    return { error: response.data['Error Message'] };
  }

  return { data: response.data };
};

// Fetching companies:
export const fetchCompanies = async (key, name, filterBy, filterData) => {
  try {
    const response = await queryGet({
      queryParams: {
        function: 'SYMBOL_SEARCH',
        keywords: name,
        apikey: key,
      },
    });

    if (response.error) {
      throw new Error(response.error);
    }

    let data = response.data.bestMatches;
    if (!data) {
      throw new Error('Something went wrong!');
    }

    return { companies: data };
  } catch (error) {
    return { error: error.message };
  }
};

// Fetching prices, Daily and monthly:
export const fetchPrices = async (key, symbol, timeFormat) => {
  try {
    const response = await queryGet({
      queryParams: {
        function: `TIME_SERIES_${timeFormat}`,
        symbol,
        outputsize: 'compact',
        apikey: key,
      },
    });

    if (response.error) {
      throw new Error(response.error);
    }

    let data = response.data;
    if (!data) {
      throw new Error('Something went wrong!');
    }

    let prices;
    if (timeFormat === 'DAILY') {
      prices = data['Time Series (Daily)'];
    }

    if (timeFormat === 'MONTHLY') {
      prices = data['Monthly Time Series'];
    }

    return { prices };
  } catch (error) {
    return { error: error.message };
  }
};

// Fetching global quote:
export const fetchQuote = async (key, symbol) => {
  try {
    const response = await queryGet({
      queryParams: {
        function: 'GLOBAL_QUOTE',
        symbol,
        apikey: key,
      },
    });

    if (response.error) {
      throw new Error(response.error);
    }

    let data = response.data['Global Quote'];
    if (!data) {
      throw new Error('Something went wrong!');
    }

    return { globalQuote: data };
  } catch (error) {
    return { error: error.message };
  }
};

// Fetching simple moving average (SMA)(Monthly):
export const fetchSMA = async (key, symbol) => {
  try {
    const response = await queryGet({
      queryParams: {
        function: 'SMA',
        symbol,
        interval: 'weekly',
        time_period: 10,
        series_type: 'open',
        apikey: key,
      },
    });

    if (response.error) {
      throw new Error(response.error);
    }

    let data = response.data;
    if (!data) {
      throw new Error('Something went wrong!');
    }

    const sMAAnalysis = data['Technical Analysis: SMA'];

    return { sMAAnalysis };
  } catch (error) {
    return { error: error.message };
  }
};

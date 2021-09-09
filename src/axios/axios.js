import axios from 'axios';

export const fetchCompanies = async (key, name, filterBy, filterData) => {
  try {
    const request = await axios.get(
      `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${name}&apikey=${key}`,
    );
    const data = request.data.bestMatches;
    if (!data) throw new Error('Something went wrong!');

    // Applying filtering options:
    if (filterBy && filterData) {
      return data.filter(
        company => company[`${filterBy.slice(3)}`] === filterData,
      );
    }
    return { companies: data };
  } catch (error) {
    return { error: error.message };
  }
};

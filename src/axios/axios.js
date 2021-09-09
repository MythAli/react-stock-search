import axios from 'axios';

const fetchData = async (key, name, filterBy, filterData) => {
  const request = await axios.get(
    `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${name}&apikey=${key}`,
  );
  const data = request.data.bestMatches;
  if (!data) return [];

  // Formatting data for ease of use:
  const betterFormatedData = data.map(company => {
    const betterFormatedCompany = {};
    for (const prop in company) {
      const newProp = prop.slice(3);
      betterFormatedCompany[newProp] = company[prop];
    }
    return betterFormatedCompany;
  });

  // Applying filtering options:
  if (filterBy && filterData) {
    return betterFormatedData.filter(
      company => company[`${filterBy}`] === filterData,
    );
  }
  return betterFormatedData;
};

export default fetchData;

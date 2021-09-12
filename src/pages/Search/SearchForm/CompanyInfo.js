import styled from 'styled-components';

const CompanyInfoStyle = styled.li`
  display: block;
  width: 30%;
  margin: 2rem auto;
  padding: 0.5rem;
  font-size: 1.5rem;
  border: 3px solid black;
  border-radius: 0.5rem;
  color: var(--main-grey);
  background-color: var(--main-background-grey);
  cursor: pointer;

  &:hover {
    background-color: #dddddd;
  }
`;

const CompanyInfo = ({ companyInfo, onClick }) => {
  const symbol = companyInfo['1. symbol'];
  const name = companyInfo['2. name'];
  const type = companyInfo['3. type'];
  const region = companyInfo['4. region'];
  const marketOpen = companyInfo['5. marketOpen'];
  const marketClose = companyInfo['6. marketClose'];
  const timeZone = companyInfo['7. timezone'];
  const curreny = companyInfo['8. currency'];
  const matchScore = companyInfo['9. matchScore'];

  return (
    <CompanyInfoStyle onClick={onClick.bind(null, name, symbol)}>
      <h3>Name: {name}</h3>
      <h5>Symbol: {symbol}</h5>
      <h5>Type: {type}</h5>
      <h5>Region: {region}</h5>
      <h5>Market Open: {marketOpen}</h5>
      <h5>Market Close: {marketClose}</h5>
      <h5>Time Zone: {timeZone}</h5>
      <h5>Currency: {curreny}</h5>
      <h5>Match Score: {matchScore}</h5>
    </CompanyInfoStyle>
  );
};

export default CompanyInfo;

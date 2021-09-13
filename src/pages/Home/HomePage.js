import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { fetchCompanies } from '../../axios/requests';

import { keyActions } from '../../store/key';
import Label from '../../components/UI/Label';
import Input from '../../components/UI/Input';
import HomePageStyle from './HomePageStyle';

const HomePage = () => {
  const history = useHistory();
  const dispatch = useDispatch();

  const [key, setKey] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const setKeyHandler = val => {
    const keyValue = val.target.value;
    setKey(keyValue);
    if (keyValue) setErrorMessage(() => null);
  };

  const formSubmitHandler = async e => {
    e.preventDefault();

    try {
      if (!key) {
        throw new Error('Field cannot be empty');
      }

      // Testing key validity:
      const data = await fetchCompanies(key, 'a'); // 'a' just for testing

      if (data.error) {
        throw new Error(data.error);
      }

      if (!data.companies || !data.companies.length) {
        throw new Error(
          'Something went wrong, make sure you inputed the right key!',
        );
      }

      dispatch(keyActions.access({ key }));
      localStorage.setItem('alphaVantageKey', key);
      history.push('/search');
    } catch (error) {
      setErrorMessage(() => error.message);
    }
  };

  return (
    <HomePageStyle>
      <form onSubmit={formSubmitHandler}>
        <Label htmlFor='key'>Please enter a valid Alpha Vantage API key</Label>
        <Input id='key' onChange={setKeyHandler} />
        {errorMessage && <p className='error'>{errorMessage}</p>}
        <button type='submit'>Next</button>
        <a
          href='https://www.alphavantage.co/support/#api-key'
          target='_blank'
          rel='noreferrer'
        >
          Or create a key here
        </a>
      </form>
    </HomePageStyle>
  );
};

export default HomePage;

import { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

import { keyActions } from '../../store/key';
import HomePageStyle from './HomePageStyle';

const HomePage = () => {
  const history = useHistory();
  const dispatch = useDispatch();

  const [errorMessage, setErrorMessage] = useState('');
  const keyRef = useRef();

  const formSubmitHandler = event => {
    event.preventDefault();

    const key = keyRef.current.value;

    const testAccess = async () => {
      try {
        if (!key) {
          throw new Error('Field cannot be empty');
        }
        const request = await axios.get(
          `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=b&apikey=${key}`,
        );
        const data = request.data.bestMatches;
        console.log(data);

        if (!data || !data.length) {
          throw new Error(
            'Something went wrong, make sure you inputed the right key!',
          );
        }
        setErrorMessage(null);
        dispatch(keyActions.access({ key }));
        localStorage.setItem('alphaVantageKey', key);
        history.push('/company-finder');
      } catch (error) {
        setErrorMessage(error.message);
      }
    };
    testAccess();
  };

  return (
    <HomePageStyle>
      <form className='api-key__form' onSubmit={formSubmitHandler}>
        <label htmlFor='key'>Please enter a valid Alpha Vantage API key</label>
        <input id='key' type='string' ref={keyRef} />
        {errorMessage && <p className='error'>{errorMessage}</p>}
        <button type='submit'>Next</button>
      </form>
    </HomePageStyle>
  );
};

export default HomePage;

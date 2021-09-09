import { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { fetchCompanies } from '../../axios/axios';

import { keyActions } from '../../store/key';
import MainLabel from '../../components/UI/MainLabel';
import MainInput from '../../components/UI/MainInput';
import MainErrorMessage from '../../components/UI/MainErrorMessage';
import MainButton from '../../components/UI/MainButton';
import HomePageStyle from './HomePageStyle';

const HomePage = () => {
  const history = useHistory();
  const dispatch = useDispatch();

  const [errorMessage, setErrorMessage] = useState(null);
  const keyRef = useRef();

  const formSubmitHandler = event => {
    event.preventDefault();

    const key = keyRef.current.value;

    const testAccess = async () => {
      try {
        if (!key) {
          throw new Error('Field cannot be empty');
        }

        // Testing key validity:
        const data = await fetchCompanies(key, 'a'); // 'a' just for testing

        console.log(data.companies);

        if (!data.companies || !data.companies.length) {
          throw new Error(
            'Something went wrong, make sure you inputed the right key!',
          );
        }
        setErrorMessage(() => null);
        dispatch(keyActions.access({ key }));
        localStorage.setItem('alphaVantageKey', key);
        history.push('/search');
      } catch (error) {
        setErrorMessage(() => error.message);
      }
    };
    testAccess();
  };

  return (
    <HomePageStyle>
      <form className='api-key__form' onSubmit={formSubmitHandler}>
        <MainLabel htmlFor='key'>
          Please enter a valid Alpha Vantage API key
        </MainLabel>
        <MainInput id='key' ref={keyRef} />
        {errorMessage && <MainErrorMessage>{errorMessage}</MainErrorMessage>}
        <MainButton type='submit'>Next</MainButton>
      </form>
    </HomePageStyle>
  );
};

export default HomePage;

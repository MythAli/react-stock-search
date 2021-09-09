import { Fragment } from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';

import GlobalStyle from './GlobalStyle';
import HomePage from './pages/Home/HomePage';
import SearchPage from './pages/Search/SearchPage';

const App = () => {
  return (
    <Fragment>
      <GlobalStyle />
      <Switch>
        <Route path='/' exact>
          <Redirect to='/home'></Redirect>
        </Route>
        <Route path='/home' exact>
          <HomePage />
        </Route>
        <Route path='/search' exact>
          <SearchPage />
        </Route>
      </Switch>
    </Fragment>
  );
};

export default App;

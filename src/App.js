import { Fragment } from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';

import GlobalStyle from './GlobalStyle';
import HomePage from './pages/Home/HomePage';
import CompanyFinderPage from './pages/CompanyFinder/CompanyFinderPage';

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
        <Route path='/company-finder' exact>
          <CompanyFinderPage />
        </Route>
      </Switch>
    </Fragment>
  );
};

export default App;

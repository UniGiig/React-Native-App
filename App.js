import { StrictMode } from 'react';
import Routes from './screens/Routes';
import { StateContextProvider } from './StateContext';

export default function App() {

  return (
    <StrictMode>
        <StateContextProvider>
            <Routes />
        </StateContextProvider>
    </StrictMode>
  );
}

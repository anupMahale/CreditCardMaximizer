import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import { LocationProvider } from './context/LocationContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Wallet } from './pages/Wallet';
import { AddCard } from './pages/AddCard';

function App() {
  return (
    <BrowserRouter>
      <WalletProvider>
        <LocationProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/add-card" element={<AddCard />} />
            </Routes>
          </Layout>
        </LocationProvider>
      </WalletProvider>
    </BrowserRouter>
  );
}

export default App;

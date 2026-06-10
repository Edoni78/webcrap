import './App.css';
import { useState } from 'react';
import AppShell from './components/AppShell';
import BusinessSearch from './components/BusinessSearch';
import ClinicSearch from './components/ClinicSearch';

function App() {
  const [activePage, setActivePage] = useState('clinics');

  return (
    <AppShell activePage={activePage} onPageChange={setActivePage}>
      {activePage === 'clinics' ? <ClinicSearch /> : <BusinessSearch />}
    </AppShell>
  );
}

export default App;

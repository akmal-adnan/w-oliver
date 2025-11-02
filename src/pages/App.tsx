import styles from '@/pages/styles.module.scss';
import { Route, Routes } from 'react-router';
import GlobePage from './GlobePage/GlobePage';
import HomePage from './HomePage/HomePage';
import RadarChartPage from './RadarChartPage/RadarChartPage';

const App = () => {
  return (
    <div className={styles.mainContainer}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/globe" element={<GlobePage />} />
        <Route path="/radar-chart" element={<RadarChartPage />} />
      </Routes>
    </div>
  );
};

export default App;

import BackIcon from '@/assets/icon/backIcon';
import DATA from '@/data/RadarChartData';
import styles from '@/pages/RadarChartPage/styles.module.scss';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';

const RadarChartPage = () => {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState<string>('Warsaw');

  // Find the selected city data
  const cityData = DATA.chartData.find(
    (item) => item.city_name === selectedCity
  );

  if (!cityData) return null;

  const labels = DATA.chartConfig[0].labels;

  // Transform data for radar chart
  const radarData = labels.map((label, index) => ({
    label,
    Global: cityData.global_data[index],
    [cityData.region]: cityData.region_data[index],
    [cityData.city_name]: cityData.city_data[index],
  }));

  return (
    <div className={styles.mainContainer}>
      <button className={styles.backButton} onClick={() => navigate('/')}>
        <BackIcon />
        Back to Home
      </button>

      {/* Hidden input to store city_name value */}
      <input type="hidden" value={selectedCity} />

      {/* City selection buttons */}
      <div className={styles.buttonContainer}>
        {DATA.chartData.map((item) => (
          <button
            key={item.id}
            className={styles.locationButton}
            onClick={() => setSelectedCity(item.city_name)}
            style={{
              backgroundColor:
                selectedCity === item.city_name
                  ? 'var(--primary-color-hover)'
                  : 'var(--primary-color)',
            }}
          >
            {item.city_name}
          </button>
        ))}
      </div>

      {/* Radar Chart */}
      <div className={styles.chartContainer}>
        <ResponsiveContainer width="80%" height={600}>
          <RadarChart
            data={radarData}
            margin={{ top: 20, right: 30, bottom: 20, left: 30 }}
          >
            <PolarGrid />
            <PolarAngleAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#999' }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: '#999' }}
            />
            <Radar
              name="Global"
              dataKey="Global"
              stroke="#8884d8"
              fill="#8884d8"
              fillOpacity={0.3}
            />
            <Radar
              name={cityData.region}
              dataKey={cityData.region}
              stroke="#82ca9d"
              fill="#82ca9d"
              fillOpacity={0.3}
            />
            <Radar
              name={cityData.city_name}
              dataKey={cityData.city_name}
              stroke="#ffc658"
              fill="#ffc658"
              fillOpacity={0.3}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RadarChartPage;

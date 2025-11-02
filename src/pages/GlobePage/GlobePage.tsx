import BackIcon from '@/assets/icon/backIcon';
import type { WorldGlobeRef } from '@/components/WorldGlobe';
import WorldGlobe from '@/components/WorldGlobe';
import DATA from '@/data/GlobeData';
import styles from '@/pages/GlobePage/styles.module.scss';
import { useRef } from 'react';
import { useNavigate } from 'react-router';

const Home = () => {
  const navigate = useNavigate();
  const globeRef = useRef<WorldGlobeRef>(null);

  const handleLocationClick = (lat: number, lng: number) => {
    globeRef.current?.focusOnLocation(lat, lng);
  };

  return (
    <div className={styles.mainContainer}>
      <button className={styles.backButton} onClick={() => navigate('/')}>
        <BackIcon />
        Back to Home
      </button>

      <div className={styles.buttonContainer}>
        {DATA.locations.map((item, index) => (
          <button
            key={index}
            className={styles.locationButton}
            onClick={() => handleLocationClick(item.latitude, item.longitude)}
          >
            {item.location_name}
          </button>
        ))}
      </div>
      <WorldGlobe ref={globeRef} />
    </div>
  );
};

export default Home;

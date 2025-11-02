import { useNavigate } from 'react-router';
import styles from './styles.module.scss';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Welcome, our distinguished guest</h1>
        <p className={styles.subtitle}>
          Explore our global presence and data insights
        </p>

        <div className={styles.buttonGrid}>
          <button
            className={styles.cardButton}
            onClick={() => navigate('/globe')}
          >
            <div className={styles.iconWrapper}>
              <svg
                className={styles.icon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className={styles.cardTitle}>World Globe</h2>
            <p className={styles.cardDescription}>
              View our office locations around the globe
            </p>
          </button>

          <button
            className={styles.cardButton}
            onClick={() => navigate('/radar-chart')}
          >
            <div className={styles.iconWrapper}>
              <svg
                className={styles.icon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h2 className={styles.cardTitle}>Radar Chart</h2>
            <p className={styles.cardDescription}>
              Analyze data insights with interactive charts
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

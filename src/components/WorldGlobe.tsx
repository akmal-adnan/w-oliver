import DATA from '@/data/GlobeData';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { GlobeMethods } from 'react-globe.gl';
import Globe from 'react-globe.gl';

export interface WorldGlobeRef {
  focusOnLocation: (lat: number, lng: number) => void;
}

const WorldGlobe = forwardRef<WorldGlobeRef>((_, ref) => {
  const globeRef = useRef<GlobeMethods | undefined>(undefined);

  useImperativeHandle(ref, () => ({
    focusOnLocation: (lat: number, lng: number) => {
      if (globeRef.current) {
        const controls = globeRef.current.controls();
        controls.autoRotate = false;
        globeRef.current.pointOfView({ lat, lng, altitude: 2 }, 1000);

        // Resume auto-rotate after animation completes
        setTimeout(() => {
          if (globeRef.current) {
            const controls = globeRef.current.controls();
            controls.autoRotate = true;
          }
        }, 3000);
      }
    },
  }));

  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.pointOfView({ altitude: 2.5 });
      const controls = globeRef.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
    }
  }, []);

  return (
    <Globe
      ref={globeRef}
      globeImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg"
      bumpImageUrl="//cdn.jsdelivr.net/npm/three-globe/example/img/earth-topology.png"
      pointsData={DATA.locations}
      pointLat={(d) => (d as { latitude: number }).latitude}
      pointLng={(d) => (d as { longitude: number }).longitude}
      pointColor={() => 'orange'}
      pointAltitude={0.03}
      pointRadius={1}
      pointLabel={(d) => (d as { location_name: string }).location_name}
      onPointClick={(d) =>
        window.open((d as { branch_url: string }).branch_url, '_blank')
      }
      labelsData={DATA.locations}
      labelLat={(d) => (d as { latitude: number }).latitude}
      labelLng={(d) => (d as { longitude: number }).longitude}
      labelText={(d) => (d as { location_name: string }).location_name}
      labelAltitude={0.08}
      labelColor={() => 'white'}
      labelSize={3}
      labelResolution={2}
    />
  );
});

export default WorldGlobe;

import Title from './Title';
import PlanetCard from './PlanetCard';

import Planets from '../data/planets';

function SolarSystem() {
  return (
    <div data-testid="solar-system">
      <Title
        headLine="Planetas"
      />

      <ul>
        {
  Planets.map((planet) => (
    <li key={ planet.name }>
      <PlanetCard
        planetName={ planet.name }
        planetImage={ planet.image }
      />
    </li>
  ))
}
      </ul>
    </div>
  );
}

export default SolarSystem;

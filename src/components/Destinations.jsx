import DestinationCard from "./DestinationCard";
import destinations from "../data";

function Destinations() {
  return (
    <section className="destinations">
      <h2>Popular Destinations</h2>

      <div className="card-container">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            name={destination.name}
            image={destination.image}
            description={destination.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Destinations;
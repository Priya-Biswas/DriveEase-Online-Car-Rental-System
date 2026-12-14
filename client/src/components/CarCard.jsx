import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const CarCard = ({ car, horizontal = false }) => {
  const currency = import.meta.env.VITE_CURRENCY;

  return (
    <Link
      to={`/car-details/${car._id}`}
      onClick={() => scrollTo(0, 0)}
      className={`group block overflow-hidden rounded-xl border border-borderColor bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md hover:border-primary ${horizontal ? "sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" : ""}`}
    >
      <div className={`relative overflow-hidden ${horizontal ? "h-48 sm:h-auto sm:min-h-52" : "h-48"}`}>
        <img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {car.isAvailable && (
          <p className="absolute top-4 left-4 bg-primary text-on-primary text-xs px-2.5 py-1 rounded-full">
            Available Now
          </p>
        )}

        {!horizontal && <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
          <span className="font-semibold">
            {currency}
            {car.pricePerDay}
          </span>
          <span className="text-sm text-white/80"> / day</span>
        </div>}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-medium">
              {car.brand} {car.model}
            </h3>
            <p className="text-gray-600 text-sm">
              {car.category} • {car.year}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-y-2 text-gray-600">
          <div className="flex items-center text-sm text-gray-600">
            <img src={assets.users_icon} alt="users" className="theme-icon h-4 mr-2" />
            <span>{car.seating_capacity} Seats</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <img src={assets.fuel_icon} alt="fuel" className="theme-icon h-4 mr-2" />
            <span>{car.fuel_type}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <img src={assets.car_icon} alt="car" className="theme-icon h-4 mr-2" />
            <span>{car.transmission}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600">
            <img
              src={assets.location_icon}
              alt="location"
              className="theme-icon h-4 mr-2"
            />
            <span>{car.location}</span>
          </div>
        </div>
        {horizontal && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold text-primary">{currency}{car.pricePerDay} <span className="text-sm">/ day</span></p>
            <span className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary">View car →</span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CarCard;

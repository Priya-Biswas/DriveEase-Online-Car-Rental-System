import { Link } from "react-router-dom";
import { motion } from "motion/react";
import CarCard from "./CarCard";
import { useAppContext } from "../context/AppContext";

export default function FeaturedSection() {
  const { cars } = useAppContext();
  const featuredCars = cars.slice(0, 6);
  const oneCar = featuredCars.length === 1;

  if (featuredCars.length === 0) return null;

  return (
    <motion.section
      aria-labelledby="featured-cars"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="featured-cars" className="text-3xl font-semibold tracking-tight">Featured cars</h2>
        <Link to="/cars" onClick={() => scrollTo(0, 0)} className="navigation-link text-primary">
          Browse all cars →
        </Link>
      </div>
      <div className={`mt-6 grid gap-5 ${oneCar ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {featuredCars.map((car, index) => (
          <motion.div
            key={car._id}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
          >
            <CarCard car={car} horizontal={oneCar} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

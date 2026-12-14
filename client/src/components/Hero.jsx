import { motion } from "motion/react";
import { cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import midnightPhoto from "../assets/driveease-mountain-suv.webp";
import lightPhoto from "../assets/driveease-white-suv.webp";

const fieldStyle = "mt-1 w-full min-w-0 bg-surface text-sm";

export default function Hero() {
  const { theme, pickupDate, setPickupDate, returnDate, setReturnDate, navigate } = useAppContext();
  const today = new Date().toLocaleDateString("sv-SE");

  return (
    <section className="relative overflow-hidden rounded-2xl border border-borderColor">
      <div className="hero-photo" aria-hidden="true">
        <img src={theme === "dark" ? midnightPhoto : lightPhoto} alt="" fetchPriority="high" />
      </div>
      <div className="relative px-5 pb-5 pt-10 sm:px-10 sm:pt-14">
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="max-w-md text-4xl font-semibold tracking-tight sm:text-6xl">
          Find your next rental
        </motion.h1>
        <p className="mt-3 max-w-sm text-base sm:text-lg">Premium cars, flexible dates, easy booking.</p>
        <motion.form
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          onSubmit={(event) => {
            event.preventDefault();
            navigate(`/cars?${new URLSearchParams(new FormData(event.currentTarget))}`);
          }}
          className="mt-32 grid grid-cols-2 gap-2 rounded-2xl border border-borderColor bg-surface p-2 shadow-lg sm:mt-24 sm:grid-cols-[1.2fr_1fr_1fr_auto] sm:items-center"
        >
          <label className="col-span-2 rounded-lg px-3 py-2 text-sm font-medium sm:col-span-1 sm:border-r sm:border-borderColor">
            Pickup location
            <select name="pickUpLocation" defaultValue="" required className={fieldStyle}>
              <option value="">Select location</option>
              {cityList.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </label>
          <label className="min-w-0 rounded-lg border-r border-borderColor px-3 py-2 text-sm font-medium">
            Pickup date
            <input className={fieldStyle} name="pickupDate" type="date" required value={pickupDate} onChange={(event) => setPickupDate(event.target.value)} min={today} />
          </label>
          <label className="min-w-0 rounded-lg px-3 py-2 text-sm font-medium">
            Return date
            <input className={fieldStyle} name="returnDate" type="date" required value={returnDate} onChange={(event) => setReturnDate(event.target.value)} min={pickupDate || today} />
          </label>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="col-span-2 cursor-pointer rounded-xl bg-primary px-5 py-3 font-medium text-on-primary hover:bg-primary-dull sm:col-span-1">
            Search cars →
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

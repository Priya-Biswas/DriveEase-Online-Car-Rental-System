import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";

export default function Banner() {
  const { isOwner } = useAppContext();

  return (
    <motion.section initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-borderColor bg-surface px-5 py-4">
      <h2 className="text-xl font-semibold">List a car on DriveEase</h2>
      <Link to={isOwner ? "/owner/add-car" : "/help"}
        className="rounded-lg border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-on-primary">
        {isOwner ? "List your car →" : "How to list a car →"}
      </Link>
    </motion.section>
  );
}

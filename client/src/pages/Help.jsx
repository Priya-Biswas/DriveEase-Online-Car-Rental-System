import { Link } from "react-router-dom";

const questions = [
  ["How do I book a car?", "Open Cars, choose a listing, select your rental dates, and submit a booking request while logged in."],
  ["Where can I see my booking status?", "Open My Bookings after signing in. The booking shows its rental dates, total price, and current status."],
  ["How do I manage a listing?", "With an owner account, open Dashboard and choose Add car, Manage Cars, or Manage Bookings from the sidebar."],
];

export default function Help() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="mb-6 text-4xl font-semibold">Help Center</h1>
      <div className="grid gap-3">
        {questions.map(([question, answer]) => (
          <details key={question} className="rounded-xl border border-borderColor bg-surface p-4">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-3 text-gray-600">{answer}</p>
          </details>
        ))}
      </div>
      <Link to="/cars" className="mt-6 inline-block font-medium text-primary">Browse Cars →</Link>
    </main>
  );
}

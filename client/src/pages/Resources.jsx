import { Link, useParams } from "react-router-dom";

const resources = {
  terms: {
    title: "Terms",
    description: "DriveEase is a car rental project. Customers can request bookings, and vehicle owners can confirm or cancel requests. Review the vehicle, rental dates, pickup location, and price before submitting a request.",
  },
  privacy: {
    title: "Privacy",
    description: "DriveEase uses your account name and email for your account and records vehicle and booking details to run the rental workflow. Owners may choose to upload a profile photo.",
  },
  cookies: {
    title: "Cookies",
    description: "DriveEase uses browser local storage for your theme preference and sign-in token. Logging out clears the stored token. You can clear the saved theme preference in your browser’s site settings.",
  },
};

export default function Resources() {
  const { topic } = useParams();
  const resource = Object.hasOwn(resources, topic) ? resources[topic] : null;

  return (
    <main className="mx-auto min-h-96 max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">{resource?.title ?? "Resource unavailable"}</h1>
      <p className="mt-4 text-gray-600">{resource?.description ?? "Visit the Help Center for available resources."}</p>
      <Link to="/help" className="mt-6 inline-block font-medium text-primary hover:underline">Help Center →</Link>
    </main>
  );
}

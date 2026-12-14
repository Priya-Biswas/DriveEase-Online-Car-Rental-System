import { useEffect, useRef, useState } from "react";
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageCars = () => {
  const { isOwner, axios, currency, fetchCars } = useAppContext();

  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const editDialog = useRef(null);

  const saveCar = async (event) => {
    event.preventDefault();
    if (isSaving) return;

    const fields = new FormData(event.currentTarget);
    const description = fields.get("description").trim();
    if (!description) {
      setSaveError("Enter a description.");
      return;
    }

    setIsSaving(true);
    setSaveError("");
    try {
      const { data } = await axios.patch(`/api/owner/cars/${editingCar._id}`, {
        pricePerDay: Number(fields.get("pricePerDay")),
        description,
      });

      if (!data.success) {
        setSaveError(data.message);
        return;
      }

      setCars((currentCars) =>
        currentCars.map((car) => car._id === data.car._id
          ? { ...car, pricePerDay: data.car.pricePerDay, description: data.car.description }
          : car)
      );
      editDialog.current.close();
      toast.success(data.message);
      fetchCars();
    } catch {
      setSaveError("Could not save changes. Try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const fetchOwnerCars = async () => {
    try {
      const { data } = await axios.get("/api/owner/cars");

      if (data.success) {
        setCars(data.cars);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post("/api/owner/toggle-car", { carId });

      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars(); // Refresh the car list after toggling
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteCar = async (carId) => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this car?"
      );

      if (!confirm) return null;

      const { data } = await axios.post("/api/owner/delete-car", { carId });

      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars(); // Refresh the car list after deletion
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    isOwner && fetchOwnerCars();
  }, [isOwner]);

  useEffect(() => {
    if (editingCar && !editDialog.current.open) {
      editDialog.current.showModal();
    }
  }, [editingCar]);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        title="Manage Cars"
        subTitle="View all listed cars, update their details, or remove them from the booking platform."
      />

      <div className="max-w-6xl w-full rounded-xl bg-surface overflow-x-auto border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Category</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium max-md:hidden">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car._id} className="border-t border-borderColor">
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={car.image}
                    alt="car"
                    className="w-12 h-12 aspect-square rounded-md object-cover"
                  />
                  <div className="max-md:hidden">
                    <p className="font-medium">
                      {car.brand} {car.model}
                    </p>
                    <p className="text-xs text-gray-500">
                      {car.seating_capacity} • {car.transmission}
                    </p>
                  </div>
                </td>

                <td className="p-3 max-md:hidden">{car.category}</td>
                <td className="p-3">
                  {currency}
                  {car.pricePerDay}/day
                </td>
                <td className="p-3 max-md:hidden">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      car.isAvailable
                        ? "bg-green-100 text-green-500"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {car.isAvailable ? "Available" : "Unavailable"}
                  </span>
                </td>

                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Edit ${car.brand} ${car.model}`}
                      onClick={() => {
                        setSaveError("");
                        setEditingCar(car);
                      }}
                      className="cursor-pointer rounded-md bg-primary/10 px-3 py-1.5 font-medium text-primary hover:bg-primary/20"
                    >
                      Edit
                    </button>
                    <button type="button" className="rounded-md border border-borderColor px-2 py-1.5" onClick={() => toggleAvailability(car._id)}>
                      {car.isAvailable ? "Hide listing" : "Show listing"}
                    </button>
                    <details>
                      <summary className="cursor-pointer px-2 py-1.5">More</summary>
                      <button type="button" className="px-2 py-1 text-feedback" onClick={() => deleteCar(car._id)}>Remove listing</button>
                    </details>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog
        ref={editDialog}
        aria-labelledby="edit-car-title"
        onClose={() => setEditingCar(null)}
        onCancel={(event) => {
          if (isSaving) event.preventDefault();
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl bg-surface p-6 shadow-xl backdrop:bg-slate-950/40"
      >
        {editingCar && (
          <form onSubmit={saveCar} className="space-y-5">
            <div className="flex items-center gap-4">
              <img src={editingCar.image} alt="" className="h-14 w-16 rounded-lg object-cover" />
              <div>
                <h2 id="edit-car-title" className="text-xl font-semibold text-slate-900">Edit car</h2>
                <p className="text-sm text-slate-600">{editingCar.brand} {editingCar.model}</p>
              </div>
            </div>

            <label className="block text-sm font-medium text-slate-700">
              Daily price{currency ? ` (${currency})` : ""}
              <input
                name="pricePerDay"
                type="number"
                min="0.01"
                step="0.01"
                required
                defaultValue={editingCar.pricePerDay}
                className="mt-2 w-full rounded-lg border border-borderColor px-3 py-2"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Description
              <textarea
                name="description"
                rows={4}
                required
                defaultValue={editingCar.description}
                className="mt-2 w-full rounded-lg border border-borderColor px-3 py-2"
              />
            </label>

            {saveError && <p role="alert" className="text-sm text-feedback">{saveError}</p>}

            <div className="flex justify-end gap-2 border-t border-borderColor pt-4">
              <button type="button" disabled={isSaving} onClick={() => editDialog.current.close()} className="rounded-lg border border-borderColor px-4 py-2 text-sm">
                Cancel
              </button>
              <button type="submit" disabled={isSaving} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary disabled:opacity-60">
                {isSaving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
};

export default ManageCars;

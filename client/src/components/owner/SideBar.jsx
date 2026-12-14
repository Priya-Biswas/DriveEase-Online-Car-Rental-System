import { useEffect, useId, useState } from "react";
import { assets, ownerMenuLinks } from "../../assets/assets";
import { NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const SideBar = () => {
  const { user, axios, fetchUser } = useAppContext();
  const location = useLocation();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const inputId = useId();
  const photo = preview || user?.image;

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const updateImage = async () => {
    if (!image || saving) return;
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("image", image);
      const { data } = await axios.post("/api/owner/update-image", formData);

      if (data.success) {
        await fetchUser();
        toast.success(data.message);
        setImage(null);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative min-h-screen md:flex flex-col items-center pt-8 max-w-13 md:max-w-60 w-full border-r border-borderColor bg-surface shrink-0 text-sm">
      <div className="group relative mx-auto w-fit">
        <input
          type="file"
          id={inputId}
          aria-label="Change profile photo"
          accept="image/*"
          className="peer sr-only"
          disabled={saving}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) setImage(file);
            event.target.value = "";
          }}
        />
        <label htmlFor={inputId} title="Change profile photo"
          className="relative grid size-9 cursor-pointer place-items-center rounded-full bg-light text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 md:size-14">
          {photo ? (
            <img src={photo} alt="" className="size-full rounded-full object-cover" />
          ) : (
            <svg viewBox="0 0 32 32" width="27" height="27" fill="currentColor" aria-hidden="true">
              <circle cx="16" cy="10" r="5" />
              <path d="M5 28a11 11 0 0 1 22 0Z" />
            </svg>
          )}
          <span className="pointer-events-none absolute top-0 right-0 grid size-5 place-items-center rounded-full bg-surface text-primary opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m14 6 4 4M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15Z" />
            </svg>
          </span>
        </label>
      </div>
      {image && (
        <button type="button" disabled={saving} onClick={updateImage}
          className="mx-auto mt-2 block cursor-pointer rounded px-1.5 py-1 text-xs text-primary">
          {saving ? "Saving…" : "Save"}
        </button>
      )}
      <p className="mt-2 text-base max-md:hidden">{user?.name}</p>

      <div className="w-full">
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            aria-label={link.name}
            className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-6 ${
              link.path === location.pathname
                ? "bg-primary/10 text-primary"
                : "text-gray-600"
            }`}
          >
            <img
              src={
                link.path === location.pathname ? link.coloredIcon : link.icon
              }
              alt="" className="theme-icon"
            />
            <span className="max-md:hidden">{link.name}</span>
            <div
              className={`${
                link.path === location.pathname && "bg-primary"
              } w-1.5 h-8 rounded-l absolute right-0`}
            ></div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default SideBar;

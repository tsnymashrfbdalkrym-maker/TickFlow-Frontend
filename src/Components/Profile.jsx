import { useEffect, useRef, useState } from "react";
import { Avatar, CARD, Field, PageHeader } from "./WorkspaceUI";

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

export default function Profile({ profile, email, onSave }) {
  const [form, setForm] = useState({ location: "", avatarUrl: "", ...profile });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(timer);
  }, [saved]);

  const update = (field) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    setSaved(false);
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    e.target.value = ""; // lets the same file be picked again later
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, photo: "Choose an image file (PNG, JPG, GIF or WebP)." }));
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setErrors((prev) => ({ ...prev, photo: "Photo must be 2 MB or smaller." }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({ ...f, avatarUrl: reader.result }));
      setErrors((prev) => ({ ...prev, photo: undefined }));
      setSaved(false);
    };
    reader.onerror = () =>
      setErrors((prev) => ({ ...prev, photo: "Couldn’t read that file. Try another one." }));
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setForm((f) => ({ ...f, avatarUrl: "" }));
    setErrors((prev) => ({ ...prev, photo: undefined }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setErrors({ fullName: "Please enter your full name." });
      return;
    }
    onSave({
      fullName: form.fullName.trim(),
      jobTitle: form.jobTitle.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      avatarUrl: form.avatarUrl,
    });
    setSaved(true);
  };

  const initial = form.fullName.trim().charAt(0).toUpperCase() || "?";
  const wide = "min-[721px]:col-span-2";

  return (
    <>
      <PageHeader title="My Profile" subtitle="View and update your personal account information." />

      <form
        onSubmit={handleSubmit}
        noValidate
        className={`${CARD} grid grid-cols-1 gap-4 p-5 md:p-6 min-[721px]:grid-cols-2`}
      >
        <div className={`flex flex-wrap items-center gap-4 border-b border-line pb-5 ${wide}`}>
          <Avatar initial={initial} src={form.avatarUrl} size="lg" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{form.fullName || "Your name"}</p>
            <p className="mb-2 text-xs text-muted">{form.location.trim() || "Location not set"}</p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                className="hidden"
                tabIndex={-1}
                aria-label="Profile photo file"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                aria-describedby="photo-hint"
                className="btn btn-secondary h-8 px-3 text-xs"
              >
                {form.avatarUrl ? "Change photo" : "Upload photo"}
              </button>
              {form.avatarUrl && (
                <button type="button" onClick={removePhoto} className="link text-xs">
                  Remove
                </button>
              )}
            </div>
            <p id="photo-hint" className="mt-1.5 text-[11px] text-muted">
              Images up to 2 MB. Your initial shows until you add a photo.
            </p>
            {errors.photo && (
              <p role="alert" className="mt-1 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {errors.photo}
              </p>
            )}
          </div>
        </div>

        <Field label="Full name" htmlFor="fullName" error={errors.fullName}>
          <input
            id="fullName"
            value={form.fullName}
            onChange={update("fullName")}
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className="field"
          />
        </Field>

        <Field label="Email" htmlFor="email">
          <input
            id="email"
            type="email"
            value={email}
            disabled
            className="field cursor-not-allowed opacity-70"
          />
        </Field>

        <Field label="Job title" htmlFor="jobTitle">
          <input
            id="jobTitle"
            value={form.jobTitle}
            onChange={update("jobTitle")}
            autoComplete="organization-title"
            className="field"
          />
        </Field>

        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={update("phone")}
            autoComplete="tel"
            className="field"
          />
        </Field>

        <Field label="Location" htmlFor="location" className={wide}>
          <input
            id="location"
            value={form.location}
            onChange={update("location")}
            placeholder="City, Country"
            autoComplete="address-level2"
            className="field"
          />
        </Field>

        <div className={`flex items-center justify-end gap-3 pt-1 ${wide}`}>
          <p role="status" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {saved ? "Changes saved." : ""}
          </p>
          <button type="submit" className="btn btn-primary h-9">
            Save changes
          </button>
        </div>
      </form>
    </>
  );
}
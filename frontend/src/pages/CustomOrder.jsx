import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaPalette,
  FaUpload,
} from "react-icons/fa";
import customImg from "../assets/custom1.jpg";
import { useLanguage } from "../context/LanguageContext.jsx";
import enTranslations from "../translations/en.json";
import amTranslations from "../translations/am.json";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CustomOrder = () => {
  const { language } = useLanguage();
  const translations = language === "AM" ? amTranslations : enTranslations;
  const translate = (text) => translations[text] || text;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [details, setDetails] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    if (submitted) {
      window.scrollTo(0, 0);
    }
  }, [submitted]);

  const submitCustomOrder = async (event) => {
    event.preventDefault();
    setError("");

    if (!photo || !["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
      setError(translate("Please upload a JPG, PNG, or WebP inspiration photo."));
      return;
    }

    if (photo.size > 3 * 1024 * 1024) {
      setError(translate("Please choose an image smaller than 3 MB."));
      return;
    }

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("phone", phone.trim());
    formData.append("address", address.trim());
    formData.append("details", details.trim());
    formData.append("designPhoto", photo);

    try {
      setLoading(true);
      await axios.post(`${API_URL}/api/custom-design-requests`, formData);
      setSubmittedName(name.trim());
      setSubmitted(true);
      setName("");
      setPhone("");
      setAddress("");
      setDetails("");
      setPhoto(null);
      event.target.reset();
    } catch (requestError) {
      setError(
        translate(
          requestError.response?.data?.message ||
            "We could not submit your request. Please try again.",
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#fff7f9] via-white to-[#ffe8ef] px-5 py-20">
        <section
          aria-labelledby="custom-order-success-title"
          aria-live="polite"
          className="w-full max-w-2xl rounded-[2rem] border border-pink-100 bg-white p-8 text-center shadow-xl sm:p-14"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-5xl text-green-600">
            <FaCheckCircle aria-hidden="true" />
          </div>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#c52d62]">
            🎉 {translate("Request received")}
          </p>
          <h1
            id="custom-order-success-title"
            className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
          >
            {translate("Thank you")}
            {language === "AM" ? "፣" : ","} {submittedName}!
          </h1>
          <h2 className="mt-4 text-lg font-semibold text-gray-800 sm:text-xl">
            {translate("Your design request has been received.")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-600">
            {translate(
              "We will call you to confirm your details and explain the next steps.",
            )}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c52d62] px-6 py-3 font-semibold text-white transition hover:bg-[#a92353]"
            >
              {translate("Continue browsing designs")}
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:border-[#c52d62] hover:text-[#c52d62]"
            >
              {translate("Return to home")}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#fff7f9] via-white to-[#ffe8ef] px-5 pb-20 pt-6 sm:px-8 md:pt-32">
      <section className="mx-auto max-w-6xl">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#a92353] transition hover:gap-3"
        >
          <FaArrowLeft aria-hidden="true" /> {translate("Back to Our Designs")}
        </Link>

        <header className="mx-auto mt-5 max-w-3xl text-center md:mt-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c52d62] shadow-sm">
            <FaPalette aria-hidden="true" /> {translate("Designed around you")}
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {translate("Request a Custom Design")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
            {translate(
              "Share your inspiration and preferences. Our designer will review your request and contact you to discuss the next steps.",
            )}
          </p>
        </header>

        <div className="mx-auto mt-10 grid max-w-5xl overflow-hidden rounded-[2rem] border border-pink-100 bg-white shadow-xl lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="relative min-h-64 overflow-hidden bg-[#24151d] lg:min-h-full">
            <img
              src={customImg}
              alt={translate("A previous Akberet Collection design")}
              className="absolute inset-0 h-full w-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-pink-200">
                Akberet Collection
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">
                {translate("Your idea, thoughtfully brought to life.")}
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/85">
                {translate(
                  "Add your contact and delivery details so we can follow up about your design.",
                )}
              </p>
            </div>
          </aside>

          <form
            onSubmit={submitCustomOrder}
            className="grid gap-5 p-6 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                {translate("Your name")}
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={100}
                  autoComplete="name"
                  required
                  className="rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-[#c52d62] focus:ring-2 focus:ring-pink-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                {translate("Phone number")}
                <input
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  maxLength={30}
                  autoComplete="tel"
                  required
                  className="rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-[#c52d62] focus:ring-2 focus:ring-pink-100"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              {translate("Delivery address")}
              <input
                type="text"
                name="address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                maxLength={300}
                autoComplete="street-address"
                required
                placeholder={translate(
                  "Area, city, and any helpful delivery details",
                )}
                className="rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-[#c52d62] focus:ring-2 focus:ring-pink-100"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              {translate("Tell us about your design")}
              <textarea
                name="details"
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                maxLength={2000}
                rows={5}
                required
                placeholder={translate(
                  "Describe the style, colors, fit, fabric, or other details you have in mind.",
                )}
                className="resize-y rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-[#c52d62] focus:ring-2 focus:ring-pink-100"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              {translate("Inspiration photo")}
              <span className="flex items-center gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-4 font-normal text-gray-600 transition hover:border-[#c52d62]">
                <FaUpload aria-hidden="true" className="shrink-0 text-[#c52d62]" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">
                    {translate("Choose a photo")}
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">
                    {translate("JPG, PNG, or WebP · Up to 3 MB")}
                  </span>
                </span>
                <input
                  type="file"
                  name="designPhoto"
                  accept="image/jpeg,image/png,image/webp"
                  required
                  onChange={(event) =>
                    setPhoto(event.target.files?.[0] || null)
                  }
                  className="max-w-[150px] text-xs"
                />
              </span>
            </label>

            <p className="text-xs leading-5 text-gray-500">
              {translate(
                "Custom design requests are submitted through this website. Telegram is available for chat support only.",
              )}
            </p>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c52d62] px-6 py-3.5 font-semibold text-white transition hover:bg-[#a92353] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? translate("Submitting request...")
                : translate("Submit custom order")}
              {!loading && <FaArrowRight aria-hidden="true" />}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default CustomOrder;

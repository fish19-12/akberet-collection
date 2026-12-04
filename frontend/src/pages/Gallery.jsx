import { Link } from "react-router-dom";
import { FaArrowRight, FaPalette } from "react-icons/fa";
import customImg from "../assets/custom1.jpg";

const Gallery = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#fff7f9] via-white to-[#ffe8ef] px-5 py-20 sm:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#c52d62] shadow-sm">
            <FaPalette aria-hidden="true" /> Akberet Collection
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Our Designs
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
            Browse and order previous designs, or open the custom order page to
            share an inspiration photo and request a design made for you.
          </p>
        </div>

        <article className="group relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2rem] shadow-xl">
          <img
            src={customImg}
            alt="Previously created designs from Akberet Collection"
            loading="lazy"
            className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[500px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
            <h2 className="text-2xl font-bold sm:text-4xl">
              Previously Created Designs
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">
              Select a design from our gallery to order it through the existing
              checkout.
            </p>
            <Link
              to="/gallery/all"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#c52d62] transition hover:gap-3"
            >
              View and order designs <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>

        <section className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-3xl border border-pink-100 bg-white p-6 text-center shadow-sm sm:p-9 md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Have a design in mind?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">
              Send your inspiration photo, design details, and delivery address
              through our secure custom order page.
            </p>
          </div>
          <Link
            to="/custom-order"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c52d62] px-6 py-3 font-semibold text-white transition hover:bg-[#a92353]"
          >
            Request custom design <FaArrowRight aria-hidden="true" />
          </Link>
        </section>
      </section>
    </main>
  );
};

export default Gallery;

import { FaTelegramPlane } from "react-icons/fa";

const Contact = () => (
  <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-[#fff7f9] via-white to-[#fff1e8] px-5 py-20">
    <section className="w-full max-w-2xl rounded-[2rem] border border-white bg-white/90 p-8 text-center shadow-xl sm:p-14">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c52d62]">
        Akberet Collection
      </p>
      <h1 className="mt-5 text-3xl font-bold leading-relaxed text-gray-900 sm:text-5xl">
        እንኳን ወደ አክበረት ኮሌክሽን በደህና መጡ
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600">
        የቀድሞ ዲዛይኖቻችንን ይመልከቱ። ብጁ ዲዛይን ለማዘዝ የሚፈልጉትን የልብስ ፎቶ እና የዲዛይን መረጃ በቴሌግራም ይላኩልን።
      </p>
      <p className="mt-3 text-sm leading-6 text-gray-500">
        Browse our previous designs, or order a custom creation by sending your
        inspiration photo and design details through Telegram.
      </p>
      <a
        href="https://t.me/alpha_zu"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#229ED9] px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-[#168ac2]"
      >
        <FaTelegramPlane aria-hidden="true" /> በቴሌግራም ያግኙን · Contact on Telegram
      </a>
    </section>
  </main>
);

export default Contact;

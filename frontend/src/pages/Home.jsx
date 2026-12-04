import Hero from "../components/Hero";
import Services from "./Services";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import About from "./About";
import Contact from "./Contact";

import { Helmet } from "react-helmet-async";

const Home = () => {
  return (
    <>
      {/* ================= SEO ================= */}

      <Helmet>
        <title>
          Akberet Collection | Habesha, Contemporary & Custom Fashion
        </title>

        <meta
          name="description"
          content="
          Akberet Collection creates Habesha clothing, contemporary designs,
          and custom fashion shaped around each customer's style.
          "
        />

        <meta
          name="keywords"
          content="
          Akberet Collection,
          Habesha clothing Ethiopia,
          luxury fashion Ethiopia,
          traditional Ethiopian clothing,
          custom made clothes Addis Ababa,
          fashion designer Ethiopia,
          premium textile materials,
          custom fashion design Ethiopia,
          elegant dresses Ethiopia
          "
        />

        <meta name="author" content="Akberet Collection" />

        <meta name="robots" content="index, follow" />

        {/* CANONICAL */}

        <link rel="canonical" href="https://fiyorinachiffon.com/" />

        {/* ================= OPEN GRAPH ================= */}

        <meta
          property="og:title"
          content="
          Akberet Collection | Luxury Fashion & Custom Designs Ethiopia
          "
        />

        <meta
          property="og:description"
          content="
          Discover Habesha clothing, contemporary designs, and custom fashion
          created by Akberet Collection.
          "
        />

        <meta
          property="og:image"
          content="https://fiyorinachiffon.com/og-image.jpg"
        />

        <meta property="og:url" content="https://fiyorinachiffon.com/" />

        <meta property="og:type" content="website" />

        <meta property="og:site_name" content="Akberet Collection" />

        {/* ================= TWITTER ================= */}

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="
          Akberet Collection | Premium Fashion Ethiopia
          "
        />

        <meta
          name="twitter:description"
          content="
          Habesha clothing, contemporary fashion, and custom designs by Akberet Collection.
          "
        />

        <meta
          name="twitter:image"
          content="https://fiyorinachiffon.com/og-image.jpg"
        />

        {/* ================= STRUCTURED DATA ================= */}

        <script type="application/ld+json">
          {`

        {
          "@context":"https://schema.org",

          "@type":"ClothingStore",

          "name":"Akberet Collection",

          "url":"https://fiyorinachiffon.com/",

          "image":
          "https://fiyorinachiffon.com/logo.png",


          "description":
          "Fashion design studio creating Habesha clothing, contemporary styles, and custom designs.",


          "founder":
          {
            "@type":"Person",
            "name":"Akberet",
            "jobTitle":"Founder, CEO, and Fashion Designer"
          },


          "sameAs":
          [
            "https://instagram.com/",
            "https://facebook.com/"
          ]

        }

        `}
        </script>
      </Helmet>

      {/* ================= PAGE CONTENT ================= */}

      <Hero />

      <Services />

      <Gallery />

      <Reviews />

      <About />

      <Contact />
    </>
  );
};

export default Home;

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Home.css";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const heroImages = [
  "https://www.terumomedical.com/content/dam/terumo-www/global-shared/terumo-tmc/en-us/stock-images/Our-Promise-Banner-Carousel.jpg",
  "https://www.terumomedical.com/content/dam/terumo-www/global-shared/career-images/Advancing-Healthcare-Slider.jpg",
  "https://www.terumomedical.com/content/dam/terumo-www/global-shared/terumo-tmc/en-us/terumo-images/TMC-Homepage-Banner-Products-Select.jpg",
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const solutions = [
    {
      title: "Interventional Systems",
      desc: "Minimally invasive technologies for cardiology, peripheral arterial disease, and oncology.",
      img: "https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer/column1_par/featurecard/image.img.jpg",
    },
    {
      title: "Medical Products",
      desc: "Infusion and injection devices designed for reliable care worldwide.",
      img: "https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer/column2_par/featurecard_copy/image.img.jpg",
    },
    {
      title: "Pharmaceutical Solutions",
      desc: "Custom product design for global pharmaceutical partners.",
      img: "https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer_copy/column1_par/featurecard/image.img.jpg",
    },
    {
      title: "Health Outcomes",
      desc: "Data-driven insights for better healthcare decision-making.",
      img: "https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer_copy/column2_par/featurecard_copy/image.img.jpg",
    },
  ];

  return (
    <div className="home">
      <section className="hero">
        <AnimatePresence>
          <motion.div
            key={current}
            className="hero-bg"
            style={{ backgroundImage: `url(${heroImages[current]})` }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </AnimatePresence>
        <div className="hero-overlay">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            Advancing Healthcare with Precision
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
          >
            Trusted medical innovation empowering professionals worldwide.
          </motion.p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Solutions
          </motion.button>
        </div>
      </section>
<section className="about section">
  <motion.div className="image" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
    <img src="https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/about/who-we-are/_jcr_content/content-par/layout_container/grid-content-par/image.img.png/1744731509156.png" alt="Healthcare professionals collaborating" />
  </motion.div>
  <motion.div className="text" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
    <h2>Who We Are</h2>
    <p>
      Terumo Medical Corporation pioneers medical device innovation, advancing care in
      over 160 countries through precision, compassion, and science-driven design.Terumo Medical Corporation (TMC) is a subsidiary of Terumo Corporation, founded in 1972 as the United States expansion of our larger Tokyo-based parent. For over 50 years, we have continued to provide the best possible solutions to healthcare providers and their patients.
    </p>
  </motion.div>
</section>

<section className="solutions section">
  <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
    Our Core Divisions
  </motion.h2>
  <div className="solutions-grid">
    {solutions.map((item, i) => (
      <motion.div className="solution-card" key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <img src={item.img} alt={item.title} />
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </motion.div>
    ))}
  </div>
</section>

      <section className="global-impact section">
        <motion.div
          className="container"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2>Global Presence</h2>
          <p>
            From Tokyo to Somerset, NJ, Terumo’s 30,000 associates deliver innovative healthcare solutions in 160+ countries.
          </p>
        </motion.div>
      </section>
<section className="careers-section">
  <header className="careers-header">
    <h2>Careers</h2>
  </header>

  <div className="careers-image">
    <img
      src="https://www.terumomedical.com/content/dam/terumo-www/global-shared/career-images/Advancing-Healthcare-Slider.jpg"
      alt="Terumo Careers"
    />
  </div>

  <div className="divider"></div>

  <div className="careers-content">
    <div className="careers-grid">
      <div className="careers-card">
        <h3 className="green-title">Create your future, and ours</h3>
        <p>
          Here you grow your own way, create to innovate, and learn as you go —
          alongside like minds who share the same commitment to the future of
          healthcare.
        </p>
        <p>
          We’re proud to launch global development programs that help associates
          shape their careers while shaping the future of care.
        </p>
      </div>

      <div className="careers-card">
        <h3 className="green-title">Enjoy a rewarding and meaningful career</h3>
        <p>
          As a team, we make a real difference to patient health today — and
          leave a lasting legacy for tomorrow.
        </p>
        <p>
          We celebrate small wins, embrace learning, and build growth together
          through curiosity, teamwork, and purpose.
        </p>
      </div>

      <div className="careers-card">
        <h3 className="green-title">For Terumo, for everyone, everywhere</h3>
        <p>
          Whether you work in engineering, sales, or manufacturing, you’ll find
          an inclusive culture that values authenticity, diversity, and
          collaboration.
        </p>
        <p>
          Together, we advance healthcare with heart — for patients everywhere.
        </p>
      </div>
    </div>
  </div>
</section>


<section className="mission section">
  <div className="content">
    <motion.h2 variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
      Our Promise
    </motion.h2>
    <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
Everything starts with our unwavering commitment to patients.

Listening sincerely to their needs and deeply understanding their hopes and aspirations, we boldly pursue innovative ways to help enhance the lives of patients around the world.    </motion.p>
    <motion.img
      src="https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/about/our-promise/_jcr_content/content-par/layout_container/grid-content-par/columncontainer_1980779612/column1_par/image.img.jpg/1750776629235.jpg"
      alt="Team collaboration"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    />
  </div>
</section>
    </div>
  );
};

export default Home;
import React from 'react';
import './Solutions.css';

const branches = [
  {
    id: 1,
    title: 'Terumo Interventional Systems (TIS)',
    desc: 'TMP designs injection and infusion therapy devices that allow clinicians to deliver the very best day-to-day care to their patients in both the human and animal health markets.',
    link: 'https://www.terumois.com',
    image: 'https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer/column1_par/featurecard/image.img.jpg',
  },
  {
    id: 2,
    title: 'TERUMO MEDICAL PRODUCTS (TMP)',
    desc: 'TMP designs injection and infusion therapy devices that allow clinicians to deliver the very best day-to-day care to their patients in both the human and animal health markets.',
    image: 'https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer/column2_par/featurecard_copy/image.img.jpg',
    link: 'https://www.terumotmp.com/',
  },
  {
    id: 3,
    title: 'TERUMO HEALTH OUTCOMES (THO)',
    desc: 'THO partners with clinicians and hospitals to help them improve patient outcomes, optimize operations and provide process investment guidance that can lead to cost savings. ',
    link: 'https://www.terumobct.com',
    image: 'https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer_copy/column1_par/featurecard/image.img.jpg',
  },
  {
    id: 4,
    title: 'PHARMACEUTICAL SOLUTIONS DIVISION (PSD)',
    desc: 'PSD offers pharmaceutical and medical device companies worldwide comprehensive product design and development services.',
    link: 'https://www.terumobct.com',
    image: 'https://www.terumomedical.com/content/terumo-tmc-internet/en_us/home/solutions/jcr:content/content-par/layout_container/grid-content-par/columncontainer_copy/column1_par/featurecard/image.img.jpg',
  },
  
];

const Solutions = () => {
  return (
    <section className="solutions-section">
      <header className="section-header">
        <h2>Our Divisions & Global Solutions</h2>
        <p>
          Across every discipline, Terumo combines innovation and compassion to improve lives through advanced medical technologies.
        </p>
      </header>

      <div className="solutions-feature-grid">
        {branches.map((b) => (
          <div key={b.id} className="feature-card">
            <div
              className="feature-image"
              style={{ backgroundImage: `url(${b.image})` }}
            >
              <div className="image-overlay"></div>
            </div>

            <div className="feature-content">
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
              <a href={b.link} target="_blank" rel="noopener noreferrer" className="feature-link">
                Learn more
              </a>
            </div>
          </div>
        ))}
      </div>
<section className="branches-section">
  <header className="branches-header">
    <h2>Six Entities Across the Business</h2>
  </header>

  <div className="branches-list">
    <div className="branch">
      <a href="https://www.terumocv.com/" target="_blank" rel="noopener noreferrer" className="branch-link">
        Terumo Cardiovascular – Elkton, MD; Ann Arbor, MI; Ashland, MA
      </a>
      <p>Develops, manufactures, and distributes medical devices for cardiac and vascular surgery.</p>
    </div>

    <div className="branch">
      <a href="https://www.microvention.com/" target="_blank" rel="noopener noreferrer" className="branch-link">
        Terumo Neuro – Alisa Viejo and Tustin, CA
      </a>
      <p>Develops minimally invasive devices for treatment of vascular diseases in the brain.</p>
    </div>

    <div className="branch">
      <a href="https://www.terumobct.com/" target="_blank" rel="noopener noreferrer" className="branch-link">
        Terumo Blood and Cell Technologies – Lakewood, CO
      </a>
      <p>Global leader in blood management, blood safety, therapeutic apheresis, cell therapy, and cell collections.</p>
    </div>

    <div className="branch">
      <a href="https://www.terumo.com/latam/es" target="_blank" rel="noopener noreferrer" className="branch-link">
        Terumo Latin America Corporation – Miami, FL
      </a>
      <p>Sells interventional and medical products in Latin America, with regional sales in Miami and Puerto Rico.</p>
    </div>

    <div className="branch">
      <span className="branch-link">Terumo Bay Area Innovation Laboratory – Campbell, CA</span>
      <p>Product development for cardiac and vascular research, R&amp;D, and pilot production.</p>
    </div>

    <div className="branch">
      <a href="https://terumoaortic.com/" target="_blank" rel="noopener noreferrer" className="branch-link">
        Terumo Aortic – Sunrise, FL
      </a>
      <p>Focused on addressing every segment of the aorta, from the aortic root to the iliac arteries.</p>
    </div>
  </div>
</section>

    </section>

    
  );
};

export default Solutions;

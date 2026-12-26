import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import StaggeredText from '../StaggeredText';
import './OurJourney.css';

import Img1996 from '../../../assets/history/FCS.webp';
import Img2000s from '../../../assets/history/SpringEnergized.webp';
import Img2010s from '../../../assets/history/Certifications.webp';
import ImgToday from '../../../assets/history/Mithson.webp';
import ImgUnit2 from '../../../assets/about/unit-2.webp';

import { company } from '../../../content/company';

// Dynamically compute decades of experience from founding year (1996) based on the current calendar year
const getDecadesText = (foundedYear = company?.founded || 1996, inWords = true) => {
  const currentYear = new Date().getFullYear();
  const years = Math.max(0, currentYear - foundedYear);
  const decades = Math.floor(years / 10);
  const words = [
    'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'
  ];
  const countText = inWords ? (words[decades] || `${decades}`) : `${decades}`;
  return `${countText} ${decades === 1 ? 'decade' : 'decades'}`;
};

export const journeyData = [
  {
    year: "1996",
    title: "Fluoro Carbon Seals",
    description: "Founded in Chennai, beginning with high-performance PTFE components for specialized engineering.",
    image: Img1996
  },
  {
    year: "2000s",
    title: "Elastomers & Thermoplastics",
    description: "Expanded into elastomers and thermoplastics, significantly growing our presence in the Oil & Gas sector.",
    image: Img2000s
  },
  {
    year: "2010s",
    title: "Global Standards",
    description: "ISO 9001:2015 certification, material test records for NORSOK M-710, BAM and API 6A, and entry into global markets.",
    image: Img2010s
  },
  {
    year: "Today",
    title: "Mithson Sealing Solutions",
    description: `Over ${getDecadesText()} of polymer engineering expertise serving the world's most demanding industries.`,
    image: ImgToday,
    // Today has two sites, so both are shown, each in full
    places: [
      { src: ImgToday, label: 'Corporate Office, Chennai (illustrative image)' },
      { src: ImgUnit2, label: 'Unit-II, Thiruporur' },
    ]
  }
];

export default function OurJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);

  // Framer Motion for the continuous blue timeline progress
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start center", "end center"]
  });

  // Smooth out the progress bar a little
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Clamp the progress between 0 and 1 to prevent the line from scaling upwards on mobile overscroll (bounce)
  const clampedProgress = useTransform(smoothProgress, [0, 1], [0, 1], { clamp: true });

  useEffect(() => {
    // Derive active index directly from scroll progress
    const unsubscribe = smoothProgress.on("change", (v) => {
      // 4 items -> thresholds at roughly 0.15, 0.4, 0.65, 0.9
      let idx = 0;
      if (v > 0.22) idx = 1;
      if (v > 0.44) idx = 2;
      if (v > 0.66) idx = 3;
      
      setActiveIndex(idx);
    });

    return () => unsubscribe();
  }, [smoothProgress]);

  // Preload images
  useEffect(() => {
    journeyData.flatMap((item) => item.places?.map((p) => p.src) ?? [item.image]).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section className="our-journey-section">
      <div className="our-journey-scroll-wrapper" ref={wrapperRef}>
        <div className="our-journey-container">
          
          {/* LEFT COLUMN: Timeline */}
          <div className="journey-left">
            <div className="journey-header">
              <span className="journey-eyebrow">HISTORY</span>
              <h2 className="journey-heading">Our Journey</h2>
            </div>

            <div className="journey-timeline">
              <div className="timeline-track-container">
                <div className="timeline-track-bg" />
                <motion.div 
                  className="timeline-track-progress" 
                  style={{ scaleY: clampedProgress, transformOrigin: 'top' }}
                />
              </div>

              <div className="timeline-items">
                {journeyData.map((item, index) => {
                  const isActive = activeIndex === index;
                  const isCompleted = index < activeIndex;

                  return (
                    <div 
                      key={index} 
                      className="milestone-block"
                    >
                    <div className={`milestone-dot ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`} />
                    
                    <div className="milestone-content">
                      <h3 className={`milestone-year ${isActive || isCompleted ? 'highlight' : ''}`}>
                        {item.year}
                      </h3>
                      
                      <div className="milestone-text-area">
                        {isActive ? (
                          <>
                            <h4 className="milestone-title active">
                              <StaggeredText text={item.title} staggerDelay={0.03} />
                            </h4>
                            <p className="milestone-desc active">
                              <StaggeredText text={item.description} staggerDelay={0.015} />
                            </p>
                          </>
                        ) : (
                          <>
                            <h4 className={`milestone-title ${isCompleted ? 'completed' : 'inactive'}`}>
                              {item.title}
                            </h4>
                            <p className={`milestone-desc ${isCompleted ? 'completed' : 'inactive'}`}>
                              {item.description}
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Image (Desktop) / Inline Image (Mobile handled by CSS) */}
        <div className="journey-right">
          <div className="journey-image-frame">
            {journeyData.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={index} 
                  className={`journey-image-wrapper ${isActive ? 'visible' : 'hidden'}`}
                >
                  {item.places ? (
                    <div className="journey-places">
                      {item.places.map((place) => (
                        <figure key={place.label} className="journey-place">
                          <img src={place.src} alt={`Mithson building: ${place.label}`} />
                          <figcaption>{place.label}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={`Mithson History - ${item.title}`}
                      className="journey-image"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        </div>
      </div>
    </section>
  );
}

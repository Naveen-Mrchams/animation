import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "../styles/scrollBar.module.css";

gsap.registerPlugin(ScrollTrigger);

const ScrollCardsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const cardData = [
    {
      title: "Briefing & Express Research",
      days: "1 DAY",
      items: ["Online Interview", "Internal Analysis", "Desk Research"],
    },
    {
      title: "Go-to-Market Strategy",
      days: "4 DAYS",
      items: [
        "Target Audience Research",
        "Unique Selling Proposition",
        "Mission",
        "Product Emotional Message",
        "Tone of Voice",
      ],
    },
    {
      title: "Branding & Design",
      days: "5 DAYS",
      items: [
        "3 Design Concepts",
        "Logotype",
        "Color Palette & Fonts",
        "Branding Assets",
        "Brandbook",
      ],
    },
    {
      title: "Implementation",
      days: "10 DAYS",
      items: [
        "Development",
        "Testing",
        "Launch Preparation",
        "Marketing Materials",
      ],
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=4000",
        scrub: true,
        pin: true,
      },
    });

    cards.forEach((card, i) => {
      timeline.to(
        card,
        {
          width: "20vw",
          ease: "none",
          backgroundColor: "#fff",
          duration: 1,
        },
        i
      );
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  return (
    <section className={styles.scrollSection} ref={sectionRef}>
      <div className={styles.cardsContainer}>
        {cardData.map((card, idx) => (
          <div
            key={idx}
            className={`${styles.card} ${styles[`card${idx + 1}`]}`}
            ref={(el) => (cardsRef.current[idx] = el)}
          >
            <div className={styles.cardContent}>
              <h2>{card.title}</h2>
              <div className={styles.dayBadge}>{card.days}</div>
              <div className={styles.bottomContent}>
                <ul>
                  {card.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScrollCardsSection;

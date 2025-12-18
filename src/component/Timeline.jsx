import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../component/Timeline.css";

gsap.registerPlugin(ScrollTrigger);

const Timeline = () => {
  const containerRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line progress animation
      gsap.to(".line-progress", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: ".timeline-section",
          start: "top 20%",
          end: "bottom 80%",
          scrub: true,
        },
      });

      // Step reveal animation
      gsap.utils.toArray(".step-item").forEach((step) => {
        gsap.to(step, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Button hover animation
      const btn = btnRef.current;
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, { scale: 1.05, duration: 0.3 });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { scale: 1, duration: 0.3 });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="spacer">Scroll Down to Start Animation ↓</div>

      <div className="container" ref={containerRef}>
        <div className="header-area">
          <a href="#" className="view-all-btn" ref={btnRef}>
            View All Projects <span className="arrow-circle">→</span>
          </a>
        </div>

        <div className="timeline-section">
          <div className="line-track">
            <div className="line-progress" />
          </div>

          <div className="step-item">
            <div className="step-number">01</div>
            <div className="step-card">
              <h2>Discovery & Strategy</h2>
              <p>
                We uncover your goals, audience, and challenges to build a clear
                roadmap for success.
              </p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">02</div>
            <div className="step-card">
              <h2>Design & Concept</h2>
              <p>
                We craft intuitive and visually stunning designs that provide a
                seamless user experience across all devices.
              </p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-number">03</div>
            <div className="step-card">
              <h2>Development & Launch</h2>
              <p>
                Our developers bring the design to life with clean, efficient
                code and rigorous testing before the big reveal.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="spacer">The End.</div>
    </>
  );
};

export default Timeline;

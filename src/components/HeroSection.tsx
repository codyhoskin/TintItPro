"use client";

import { useRef, useEffect, useState, Suspense } from "react";
import styles from "../styles/Hero.module.css";
import Link from "next/link";
import {
  FaCalculator,
  FaClipboard,
  FaChevronRight,
  FaCheckCircle,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { GiPartyPopper } from "react-icons/gi";
import WhatsAppButton from "./WhatsApp";
import LogoCarousel from "./LogoCarousel";
import { LogoSkeleton } from "./Skeletons";
import GoogleReviews from "./GoogleReviews";

// Start the original stagger at first paint, independently of hydration.
const entrance = {
  actions: { animation: `${styles.rise} 600ms ease 80ms backwards` },
  heading: { animation: `${styles.rise} 800ms ease 160ms backwards`, "--rise": "16px" },
  intro: { animation: `${styles.rise} 750ms ease 80ms backwards`, "--rise": "20px", "--blur": "4px" },
  windows: { animation: `${styles.rise} 900ms ease 160ms backwards`, "--rise": "24px", "--blur": "5px" },
  stone: { animation: `${styles.rise} 1050ms ease 240ms backwards`, "--rise": "28px", "--blur": "6px" },
  badge: { animation: `${styles.rise} 800ms ease 330ms backwards`, transform: "rotate(-4deg)", "--tilt": "-4deg" },
  benefits: { animation: `${styles.rise} 1s ease 360ms backwards`, "--rise": "12px" },
};

const Hero = () => {
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    const node = buttonRef.current
    if (node) observer.observe(node)

    const video = videoRef.current
    // Only switch sources if a wider viewport exposes the edge of a crop.
    const observerSize = new ResizeObserver(([{ contentRect }]) => {
      if (video && video.videoWidth && video.videoWidth < 1280 &&
          contentRect.width * video.videoHeight > contentRect.height * video.videoWidth) {
        video.load()
      }
    })
    if (video) observerSize.observe(video)

    return () => {
      observerSize.disconnect()
      observer.disconnect()
    }
  }, [])

  const benefitPillStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 16px",
    borderRadius: 0,
    border: "1px solid rgba(255,255,255,0.22)",
    background: "rgba(255,255,255,0.08)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.10), var(--glass-edge)",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: 1.15,
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
  };

  const checkIconStyle: React.CSSProperties = {
    color: "#ffffff",
    flexShrink: 0,
  };

  return (
    <>
      <link rel="preload" as="image" href="/images/hero-opening.webp" fetchPriority="high" />
      <section className={styles.hero}>
        <div className={styles.heroMedia}>
          <video
            ref={videoRef}
            className={styles.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-opening.webp"
          >
            <source media="(max-aspect-ratio: 9/16)" src="/video/hero-phone.mp4" type='video/mp4; codecs="av01.0.04M.08"' />
            <source media="(orientation: portrait)" src="/video/hero-portrait.mp4" type='video/mp4; codecs="av01.0.04M.08"' />
            <source src="/video/hero-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
            <source src="/video/tintitproHero.mp4" type="video/mp4" />
          </video>
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroInner}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "16px",
              ...entrance.actions,
            }}
          >
            <Link
              href="/#estimator"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginLeft: "10px",
                padding: "4px 4px",
                borderRadius: 0,
                border: "1px solid rgba(255,255,255,0.35)",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "15px",
                textDecoration: "none",
                backgroundColor: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow: "var(--glass-edge)",
                transition: "all 0.25s ease-in-out",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--primary)";
                e.currentTarget.style.color = "white";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)";
                e.currentTarget.style.color = "#ffffff";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "4px 10px",
                  backgroundColor: "var(--primary)",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: 900,
                  borderRadius: 0,
                  gap: "6px",
                }}
              >
                <span style={{ fontSize: "inherit", fontWeight: "inherit" }}>
                  NEW
                </span>
                <GiPartyPopper aria-hidden="true" size={18} />
              </span>

              <span style={{ whiteSpace: "nowrap" }}>
                Get an Instant Estimate!
              </span>
              <FaCalculator aria-hidden="true" style={{ marginRight: "8px" }} />
              <FaChevronRight aria-hidden="true" size={14} />
            </Link>

            <WhatsAppButton />
          </div>

          <div
            style={{
              ...entrance.heading,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "18px",
                marginBottom: "18px",
                maxWidth: "1180px",
                position: "relative",
              }}
            >
              <h1
                className={styles.title}
                style={{
                  textAlign: "left",
                  lineHeight: 0.94,
                  letterSpacing: "-0.05em",
                  margin: 0,
                  color: "#ffffff",
                  textShadow: "0 10px 30px rgba(0,0,0,0.28)",
                  flex: "1 1 720px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    color: "#0042DD",
                    ...entrance.intro,
                  }}
                >
                  Protect your
                </span>

                <span
                  style={{
                    display: "block",
                    color: "#ffffff",
                    ...entrance.windows,
                  }}
                >
                  Windows, Glass &
                </span>

                <span
                  style={{
                    display: "block",
                    color: "#d6e7f3",
                    ...entrance.stone,
                  }}
                >
                  Natural Stone Surfaces
                </span>
              </h1>

              <div
                style={{
                  position: "absolute",
                  right: "0px",
                  top: "0px",
                  zIndex: 2,
                  ...entrance.badge,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 12px",
                    background: "rgba(255,255,255,0.12)",
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: 700,
                    borderRadius: 0,
                    border: "1px solid rgba(255,255,255,0.28)",
                    whiteSpace: "nowrap",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.14), var(--glass-edge)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                  }}
                >
                  <MdLocationOn aria-hidden="true" size={18} />
                  Calgary, AB
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                alignItems: "center",
                marginBottom: "30px",
                maxWidth: "980px",
                ...entrance.benefits,
              }}
            >
              <span style={benefitPillStyle}>
                <FaCheckCircle aria-hidden="true" size={14} style={checkIconStyle} />
                Reduce heat & glare
              </span>

              <span style={benefitPillStyle}>
                <FaCheckCircle aria-hidden="true" size={14} style={checkIconStyle} />
                Protect interiors from fading
              </span>

              <span style={benefitPillStyle}>
                <FaCheckCircle aria-hidden="true" size={14} style={checkIconStyle} />
                Reduce water spots & buildup
              </span>

              <span style={benefitPillStyle}>
                <FaCheckCircle aria-hidden="true" size={14} style={checkIconStyle} />
                Prevent etching & stains on natural stone
              </span>
            </div>
          </div>

          <div className={styles.ctaButtons}>
            <a
              href="https://tintitpro.setmore.com/"
              className={`${styles.primaryButton} ${
                isVisible ? styles.animate : ""
              }`}
              aria-label="Request a Consultation"
              ref={buttonRef}
            >
              <FaClipboard aria-hidden="true" size={20} style={{ marginRight: "8px" }} />
              Request a Consultation
            </a>

            <div style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  minWidth: "min(100%, 360px)",
                  maxWidth: "360px",
                  width: "100%",
                  padding: "8px 0",
                }}
              >
                <GoogleReviews />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        style={{
          width: "100%",
          display: "flex",
          padding: "0 20px",
          justifyContent: "center",
          marginTop: "-20px",
          marginBottom: "20px",
        }}
      >
        <div style={{ maxWidth: "1000px", width: "100%" }}>
          <Suspense fallback={<LogoSkeleton />}>
            <LogoCarousel />
          </Suspense>
        </div>
      </div>
    </>
  );
};

export default Hero;

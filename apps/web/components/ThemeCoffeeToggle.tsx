
"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal, flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

const ANIMATION_DURATION = 2500;
const TRANSITION_DELAY = 50;
const THEME_CHANGE_DELAY = 1000;

export function ThemeCoffeeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  const [liquidBody, setLiquidBody] = useState("#1A110F");
  const [liquidFoam, setLiquidFoam] = useState("#3A221C");

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const animationInProgressRef = useRef(false);

  // ==========================================
  // 1. Theme Initialization
  // ==========================================

  useEffect(() => {
    setMounted(true);

    const storedTheme = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    const shouldUseDark =
      storedTheme === "dark" || (!storedTheme && prefersDark);

    setIsDark(shouldUseDark);

    document.documentElement.classList.toggle(
      "dark",
      shouldUseDark,
    );
  }, []);

  // ==========================================
  // 2. Timer Management
  // ==========================================

  const addTimer = (
    callback: () => void,
    delay: number,
  ) => {
    const timer = setTimeout(() => {
      timersRef.current = timersRef.current.filter(
        (item) => item !== timer,
      );

      callback();
    }, delay);

    timersRef.current.push(timer);

    return timer;
  };

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  // ==========================================
  // 3. Apply Theme
  // ==========================================

  const applyTheme = (nextIsDark: boolean) => {
    document.documentElement.classList.toggle(
      "dark",
      nextIsDark,
    );

    localStorage.setItem(
      "theme",
      nextIsDark ? "dark" : "light",
    );

    setIsDark(nextIsDark);
  };

  // ==========================================
  // 4. Finish Animation
  // ==========================================

  const finishAnimation = () => {
    document.documentElement.classList.remove(
      "coffee-transition",
    );

    setIsAnimating(false);
    setUseFallback(false);

    animationInProgressRef.current = false;
  };

  // ==========================================
  // 5. Fallback Animation
  // ==========================================

  const startFallbackAnimation = (
    nextIsDark: boolean,
  ) => {
    setUseFallback(true);

    addTimer(() => {
      applyTheme(nextIsDark);
    }, THEME_CHANGE_DELAY);

    addTimer(() => {
      finishAnimation();
    }, ANIMATION_DURATION);
  };

  // ==========================================
  // 6. Theme Toggle
  // ==========================================

  const toggleTheme = () => {
    if (animationInProgressRef.current) return;

    animationInProgressRef.current = true;

    clearTimers();

    const nextIsDark = !isDark;

    setLiquidBody(
      nextIsDark ? "#1A110F" : "#D4A373",
    );

    setLiquidFoam(
      nextIsDark ? "#3c2317" : "#FCF9F5",
    );

    setIsAnimating(true);

    addTimer(() => {
      const supportsViewTransition =
        typeof document.startViewTransition === "function";

      if (!supportsViewTransition) {
        startFallbackAnimation(nextIsDark);
        return;
      }

      try {
        setUseFallback(false);

        document.documentElement.classList.add(
          "coffee-transition",
        );

        const transition = document.startViewTransition(() => {
          flushSync(() => {
            applyTheme(nextIsDark);
          });
        });

        transition.finished
          .then(() => {
            finishAnimation();
          })
          .catch(() => {
            finishAnimation();
          });
      } catch {
        document.documentElement.classList.remove(
          "coffee-transition",
        );

        startFallbackAnimation(nextIsDark);
      }
    }, TRANSITION_DELAY);
  };

  // ==========================================
  // 7. Cleanup
  // ==========================================

  useEffect(() => {
    return () => {
      clearTimers();

      document.documentElement.classList.remove(
        "coffee-transition",
      );

      animationInProgressRef.current = false;
    };
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10 sm:w-10 sm:h-10" />;
  }

  // ==========================================
  // 8. SVG Wave Mask
  // ==========================================

  const svgMask = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 150' preserveAspectRatio='none'%3E%3Cpath d='M0,75 C250,150 250,0 500,75 C750,150 750,0 1000,75 L1000,150 L0,150 Z' fill='black'/%3E%3C/svg%3E")`;

  const getSingleWave = (
    colorHex: string,
    opacity: number,
    pathD: string,
  ) => {
    const encodedColor = encodeURIComponent(colorHex);

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 150" preserveAspectRatio="none">
        <path d="${pathD}" fill="${encodedColor}" opacity="${opacity}"/>
      </svg>
    `;

    return `url("data:image/svg+xml;utf8,${svg.trim()}")`;
  };

  // ==========================================
  // 9. Animation Styles
  // ==========================================

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            :root {
              --coffee-wave-mask: ${svgMask};
              --liquid-body: ${liquidBody};
              --liquid-foam: ${liquidFoam};
            }

            /* ===== Main View Transition ===== */

            html.coffee-transition::view-transition-group(root) {
              animation-duration: ${ANIMATION_DURATION}ms;
            }

            html.coffee-transition::view-transition-old(root) {
              animation: none;
              z-index: 1;
              opacity: 1;
            }

            html.coffee-transition::view-transition-new(root) {
              animation: fill-cup-mask ${ANIMATION_DURATION}ms cubic-bezier(0.45, 0, 0.15, 1) forwards;
              z-index: 2;

              -webkit-mask-image:
                var(--coffee-wave-mask),
                linear-gradient(black, black);

              mask-image:
                var(--coffee-wave-mask),
                linear-gradient(black, black);

              -webkit-mask-size:
                1000px 150px,
                100vw 200vh;

              mask-size:
                1000px 150px,
                100vw 200vh;

              -webkit-mask-repeat:
                repeat-x,
                no-repeat;

              mask-repeat:
                repeat-x,
                no-repeat;

              -webkit-backface-visibility: hidden;
              backface-visibility: hidden;
            }

            /* ===== Independent Coffee Wave Transition ===== */

            html.coffee-transition::view-transition-group(coffee-wave) {
              z-index: 999999;
              animation: none;
            }

            html.coffee-transition::view-transition-old(coffee-wave) {
              display: none;
            }

            html.coffee-transition::view-transition-new(coffee-wave) {
              animation: none;
              opacity: 1;
            }

            /* ===== Main Wave Container ===== */

            .coffee-leader {
              position: absolute;
              top: 0;
              left: 0;
              width: 100vw;
              height: 150px;
              z-index: 10;

              will-change: transform;
              transform: translate3d(0, 0, 0);
              backface-visibility: hidden;

              animation:
                wave-rise ${ANIMATION_DURATION}ms cubic-bezier(0.45, 0, 0.15, 1) forwards;
            }

            .wave-layer {
              position: absolute;
              top: 0;
              left: 0;
              width: calc(100vw + 1000px);
              height: 100%;

              background-repeat: repeat-x;
              background-size: 1000px 150px;

              will-change: transform;
              transform: translate3d(0, 0, 0);
              backface-visibility: hidden;
            }

            .wave-locked {
              animation:
                wave-sync-x ${ANIMATION_DURATION}ms cubic-bezier(0.45, 0, 0.15, 1) forwards;
            }

            /* ===== Main Animation Keyframes ===== */

            @keyframes fill-cup-mask {
              0%, 10% {
                -webkit-mask-position:
                  0px 100vh,
                  0px calc(100vh + 149px);

                mask-position:
                  0px 100vh,
                  0px calc(100vh + 149px);
              }

              90%, 100% {
                -webkit-mask-position:
                  -1000px -20vh,
                  0px calc(-20vh + 149px);

                mask-position:
                  -1000px -20vh,
                  0px calc(-20vh + 149px);
              }
            }

            @keyframes wave-rise {
              0%, 10% {
                transform: translate3d(0, 100vh, 0);
              }

              90%, 100% {
                transform: translate3d(0, -20vh, 0);
              }
            }

            @keyframes wave-sync-x {
              0%, 10% {
                transform: translate3d(0, 0, 0);
              }

              90%, 100% {
                transform: translate3d(-1000px, 0, 0);
              }
            }

            /* ===== Background Wave Movement ===== */

            .wave-fast {
              animation: wave-roll 1.5s linear infinite;
            }

            .wave-med {
              animation: wave-roll 2.5s linear infinite;
            }

            @keyframes wave-roll {
              0% {
                transform: translate3d(0, 0, 0);
              }

              100% {
                transform: translate3d(-1000px, 0, 0);
              }
            }

            /* ===== Theme Icon Animation ===== */

            .theme-toggle-icon {
              animation: theme-icon-appear 300ms ease both;
            }

            @keyframes theme-icon-appear {
              0% {
                opacity: 0;
                transform: scale(0.65) rotate(-35deg);
              }

              100% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
              }
            }
          `,
        }}
      />

      {/* ==========================================
          Theme Toggle Button
          ========================================== */}

      <button
        type="button"
        onClick={toggleTheme}
        disabled={isAnimating}
        className="
          p-2
          rounded-full
          relative
          z-40
          transition-colors
          duration-300
          hover:bg-[#E3C3A4]/20
          disabled:cursor-not-allowed
        "
        aria-label="تغییر پوسته"
        aria-pressed={isDark}
      >
        {isDark ? (
          <Sun
            key="sun"
            className="
              theme-toggle-icon
              w-5 h-5 sm:w-6 sm:h-6
              text-amber-500
              hover:text-amber-400
              transition-colors
            "
          />
        ) : (
          <Moon
            key="moon"
            className="
              theme-toggle-icon
              w-5 h-5 sm:w-6 sm:h-6
              text-gray-600
              hover:text-gray-800
              transition-colors
            "
          />
        )}
      </button>

      {/* ==========================================
          Coffee Liquid Animation
          ========================================== */}

      {isAnimating &&
        createPortal(
          <div
            className="fixed inset-0"
            style={{
              zIndex: 999999,
              pointerEvents: "auto",
              touchAction: "none",
              isolation: "isolate",
            }}
          >
            <div
              className="coffee-leader"
              style={{
                pointerEvents: "none",
                viewTransitionName: "coffee-wave",
              }}
            >
              {/* ===== 1. Back Waves ===== */}

              <div
                className="wave-layer wave-fast"
                style={{
                  zIndex: 1,

                  backgroundImage: getSingleWave(
                    liquidBody,
                    0.5,
                    "M0,75 C150,150 300,0 500,75 C700,150 850,0 1000,75 L1000,150 L0,150 Z",
                  ),
                }}
              />

              <div
                className="wave-layer wave-med"
                style={{
                  zIndex: 2,

                  backgroundImage: getSingleWave(
                    liquidBody,
                    0.8,
                    "M0,75 C200,0 350,150 500,75 C650,0 800,150 1000,75 L1000,150 L0,150 Z",
                  ),
                }}
              />

              {/* ===== 2. Front Solid Wave ===== */}

              <div
                className="wave-layer wave-locked"
                style={{
                  zIndex: 4,

                  backgroundImage: getSingleWave(
                    liquidFoam,
                    1,
                    "M0,75 C250,150 250,0 500,75 C750,150 750,0 1000,75 L1000,150 L0,150 Z",
                  ),
                }}
              />
            </div>

            {/* ===== Fallback Liquid Body ===== */}

            {useFallback && (
              <div
                className="absolute left-0 w-full h-[150vh] bg-[var(--liquid-body)]"
                style={{
                  top: "145px",

                  animation: `
                    wave-rise ${ANIMATION_DURATION}ms
                    cubic-bezier(0.45, 0, 0.15, 1)
                    forwards
                  `,
                }}
              />
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

"use client";

import confetti from "canvas-confetti";

/**
 * Sacred Vedic Pushpavrishti (Flower Petals & Gold Confetti) Engine
 * Simulates marigold (गेंदा), sacred saffron, and gold foil blessings.
 */

const SACRED_COLORS = [
  "#FF9933", // Sacred Bhagwa Saffron
  "#D4AF37", // Vedic Gold
  "#FFD700", // Bright Suvarna Gold
  "#E65100", // Deep Kesari
  "#B8860B", // Dark Goldenrod
  "#FFF8E1", // Snan Chandan
  "#D32F2F", // Temple Kumkum Red
];

export const triggerMarigoldShower = () => {
  if (typeof window === "undefined") return;

  // Left temple burst
  confetti({
    particleCount: 45,
    angle: 60,
    spread: 60,
    origin: { x: 0.1, y: 0.8 },
    colors: SACRED_COLORS,
    shapes: ["circle", "square"],
    scalar: 1.1,
  });

  // Right temple burst
  confetti({
    particleCount: 45,
    angle: 120,
    spread: 60,
    origin: { x: 0.9, y: 0.8 },
    colors: SACRED_COLORS,
    shapes: ["circle", "square"],
    scalar: 1.1,
  });

  // Center golden sanctum burst after 200ms
  setTimeout(() => {
    confetti({
      particleCount: 65,
      spread: 90,
      origin: { x: 0.5, y: 0.65 },
      colors: SACRED_COLORS,
      scalar: 1.25,
      startVelocity: 35,
    });
  }, 220);
};

export const triggerSankalpBlessing = () => {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 75,
    spread: 100,
    origin: { y: 0.6 },
    colors: SACRED_COLORS,
    scalar: 1.3,
  });
};

export const triggerMiniSparks = () => {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 22,
    spread: 45,
    origin: { y: 0.85 },
    colors: ["#D4AF37", "#FFB300", "#FF6F00"],
    scalar: 0.85,
  });
};

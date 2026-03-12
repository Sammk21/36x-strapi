export default {
  config: {
    // ─── App Meta ────────────────────────────────────────────────────────────
    locales: [],

    // ─── Theme ───────────────────────────────────────────────────────────────
    theme: {
      // ── Light Mode ──────────────────────────────────────────────────────────
      light: {
        colors: {
          // Brand primaries — lemon on black
          primary100: "#FEFDE8", // lemon tint (hover bg, subtle fills)
          primary200: "#FEF9C3", // lemon light
          primary500: "#EFE016", // lemon mid
          primary600: "#D4C900", // lemon base — buttons, links, active states
          primary700: "#B5AB00", // lemon dark (pressed states)

          // Neutrals — rich charcoal system
          neutral0: "#FFFFFF",
          neutral100: "#F5F5F0", // off-white page bg
          neutral150: "#EDECE6",
          neutral200: "#E4E3DB",
          neutral300: "#C9C8BF",
          neutral400: "#A8A79E",
          neutral500: "#7A7A72",
          neutral600: "#555550",
          neutral700: "#3A3A36",
          neutral800: "#1E1E1A", // near-black text
          neutral900: "#0F0F0C", // pure black

          // Semantic
          success500: "#22C55E",
          success600: "#16A34A",
          success700: "#15803D",
          danger500: "#EF4444",
          danger600: "#DC2626",
          danger700: "#B91C1C",
          warning500: "#F59E0B",
          warning600: "#D97706",
          warning700: "#B45309",
          secondary500: "#8B5CF6",
          secondary600: "#7C3AED",
          secondary700: "#6D28D9",

          // Button text — always black on lemon
          buttonNeutral0: "#0F0F0C",

          // Shadows / glows
          shadow: "rgba(15,15,12,0.08)",
          shadowMd: "rgba(15,15,12,0.12)",
          shadowLg: "rgba(15,15,12,0.18)",
        },

        shadows: {
          filterShadow: "0 1px 4px rgba(15,15,12,0.08)",
          tableShadow: "0 2px 12px rgba(15,15,12,0.06)",
          popupShadow: "0 8px 32px rgba(15,15,12,0.14)",
        },

        spaces: {
          "1": "4px",
          "2": "8px",
          "3": "12px",
          "4": "16px",
          "5": "20px",
          "6": "24px",
          "7": "28px",
          "8": "32px",
          "10": "40px",
          "11": "44px",
          "12": "48px",
        },

        borderRadius: {
          "1": "4px",
          "2": "6px",
          "3": "8px",
          "4": "10px",
          "5": "12px",
        },

        fontSizes: {
          "1": "11px",
          "2": "12px",
          "3": "13px",
          "4": "14px",
          "5": "16px",
          "6": "18px",
          "7": "20px",
        },

        fontWeights: {
          regular: 400,
          semiBold: 500,
          bold: 600,
          extrabold: 700,
        },

        lineHeights: {
          "1": "1.14",
          "2": "1.25",
          "3": "1.43",
          "4": "1.5",
          "5": "1.67",
          "6": "2",
        },
      },

      // ── Dark Mode ───────────────────────────────────────────────────────────
      dark: {
        colors: {
          // Brand primaries — lemon pops on deep black
          primary100: "#1A1A00", // darkest lemon tint (subtle bg)
          primary200: "#2E2D00", // dark lemon fill
          primary500: "#EFE016", // lemon vivid
          primary600: "#D4C900", // lemon base — buttons, links, active
          primary700: "#F5EF40", // lemon bright (hover on dark)

          // Neutrals — deep black system
          neutral0: "#0A0A08", // true black surface
          neutral100: "#111110", // sidebar / nav bg
          neutral150: "#161614",
          neutral200: "#1E1E1B",
          neutral300: "#2A2A26",
          neutral400: "#3C3C37",
          neutral500: "#5C5C56",
          neutral600: "#8A8A82",
          neutral700: "#B8B8B0",
          neutral800: "#DEDED8",
          neutral900: "#F5F5F0", // near-white text

          // Semantic
          success500: "#4ADE80",
          success600: "#22C55E",
          success700: "#16A34A",
          danger500: "#F87171",
          danger600: "#EF4444",
          danger700: "#DC2626",
          warning500: "#FCD34D",
          warning600: "#F59E0B",
          warning700: "#D97706",
          secondary500: "#A78BFA",
          secondary600: "#8B5CF6",
          secondary700: "#7C3AED",

          // Button text — black text on lemon buttons (high contrast)
          buttonNeutral0: "#0A0A08",

          // Shadows / glows — lemon-tinted shadow for premium feel
          shadow: "rgba(212,201,0,0.06)",
          shadowMd: "rgba(212,201,0,0.10)",
          shadowLg: "rgba(212,201,0,0.15)",
        },

        shadows: {
          filterShadow: "0 1px 4px rgba(0,0,0,0.4)",
          tableShadow:
            "0 2px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(212,201,0,0.06)",
          popupShadow:
            "0 8px 32px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,201,0,0.08)",
        },

        spaces: {
          "1": "4px",
          "2": "8px",
          "3": "12px",
          "4": "16px",
          "5": "20px",
          "6": "24px",
          "7": "28px",
          "8": "32px",
          "10": "40px",
          "11": "44px",
          "12": "48px",
        },

        borderRadius: {
          "1": "4px",
          "2": "6px",
          "3": "8px",
          "4": "10px",
          "5": "12px",
        },

        fontSizes: {
          "1": "11px",
          "2": "12px",
          "3": "13px",
          "4": "14px",
          "5": "16px",
          "6": "18px",
          "7": "20px",
        },

        fontWeights: {
          regular: 400,
          semiBold: 500,
          bold: 600,
          extrabold: 700,
        },

        lineHeights: {
          "1": "1.14",
          "2": "1.25",
          "3": "1.43",
          "4": "1.5",
          "5": "1.67",
          "6": "2",
        },
      },
    },
  },

  bootstrap() {},
};

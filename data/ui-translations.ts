import { deepFreeze } from "@/lib/security";

import type { Locale } from "@/data/translations";

const uiTranslations = {
  uz: {
    navbar: {
      menuToggleLabel: "Navigatsiya menyusini ochish yoki yopish",
      languages: {
        uz: "UZ",
        en: "EN",
        ru: "RU"
      }
    },
    projects: {
      previewLabel: "Ko'rinish",
      sampleMetricLabel: "Buyurtmalar"
    }
  },
  en: {
    navbar: {
      menuToggleLabel: "Toggle navigation menu",
      languages: {
        uz: "UZ",
        en: "EN",
        ru: "RU"
      }
    },
    projects: {
      previewLabel: "Preview",
      sampleMetricLabel: "Orders"
    }
  },
  ru: {
    navbar: {
      menuToggleLabel: "Переключить меню навигации",
      languages: {
        uz: "UZ",
        en: "EN",
        ru: "RU"
      }
    },
    projects: {
      previewLabel: "Превью",
      sampleMetricLabel: "Заказы"
    }
  }
} satisfies Record<Locale, {
  navbar: {
    menuToggleLabel: string;
    languages: Record<Locale, string>;
  };
  projects: {
    previewLabel: string;
    sampleMetricLabel: string;
  };
}>;

export const uiContent = deepFreeze(uiTranslations);

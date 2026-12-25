// The confetti that the home page can show, and the query parameter that
// starts each one (for example /?wit=true). ConfettiGate reads the parameters
// to decide if the confetti code loads at all; ConfettiWrapper draws it.
export const CONFETTI_IMAGES = [
  {
    imagePath: "/images/confetti/wit.webp",
    invertedImagePath: "/images/confetti/wit.webp",
    urlParam: "wit",
    trackingEvent: "WIT_Confetti",
  },
  {
    imagePath: "/images/confetti/ss.webp",
    invertedImagePath: "/images/confetti/ss-inverted.webp",
    urlParam: "socraticaW25",
    trackingEvent: "SocraticaSymposiumW25_Confetti",
  },
  {
    imagePath: "/images/confetti/pwl.webp",
    invertedImagePath: "/images/confetti/pwl.webp",
    urlParam: "pwl",
    trackingEvent: "PWL_Confetti",
  },
  {
    imagePath: "/images/confetti/pd.webp",
    invertedImagePath: "/images/confetti/pd.webp",
    urlParam: "pd",
    trackingEvent: "PD_Confetti",
  },
  {
    imagePath: "/images/confetti/mlh.webp",
    invertedImagePath: "/images/confetti/mlh.webp",
    urlParam: "mlh",
    trackingEvent: "MLH_Confetti",
  },
];

/** True when the query string asks for one of the confetti. */
export function hasConfettiParam(search: string): boolean {
  const params = new URLSearchParams(search);
  return CONFETTI_IMAGES.some(
    (config) => params.get(config.urlParam) === "true"
  );
}

import flockiqIcon from "../../public/flockiq-icon.png";
import flockiqLogo from "../../public/flockiq-logo.png";
import aiScanVisualization from "../../public/images/ai-scan-visualization.jpg";
import birdIdTracking from "../../public/images/bird-id-tracking.jpg";
import cameraCloseup from "../../public/images/camera-closeup.jpg";
import cameraPoultryHouse from "../../public/images/camera-poultry-house.jpg";
import ducksFlock from "../../public/images/ducks-flock.jpg";
import farmerCameraMonitor from "../../public/images/farmer-camera-monitor.jpg";
import farmerPhoneAlert from "../../public/images/farmer-phone-alert.jpg";
import flockCloseup from "../../public/images/flock-closeup.jpg";
import flockTrackingBoxes from "../../public/images/flock-tracking-boxes.jpg";
import guineaFowl from "../../public/images/guinea-fowl.jpg";
import heroPoultryHouse from "../../public/images/hero-poultry-house.jpg";
import poultryTrackingHud from "../../public/images/poultry-tracking-hud.jpg";
import turkeysFlock from "../../public/images/turkeys-flock.jpg";
import unsplashChickens from "../../public/images/unsplash-chickens.jpg";
import vetFarmVisit from "../../public/images/vet-farm-visit.jpg";

export const media = {
  flockiqIcon,
  flockiqLogo,
  aiScanVisualization,
  birdIdTracking,
  cameraCloseup,
  cameraPoultryHouse,
  ducksFlock,
  farmerCameraMonitor,
  farmerPhoneAlert,
  flockCloseup,
  flockTrackingBoxes,
  guineaFowl,
  heroPoultryHouse,
  poultryTrackingHud,
  turkeysFlock,
  unsplashChickens,
  vetFarmVisit,
} as const;

export type MediaKey = keyof typeof media;

/** Poultry types FlockIQ can watch — used on marketing pages. */
export const poultryGallery = [
  {
    src: media.unsplashChickens,
    alt: "Chickens in a free-range yard",
    label: "Chickens",
  },
  {
    src: media.ducksFlock,
    alt: "Ducks in a poultry yard",
    label: "Ducks",
  },
  {
    src: media.turkeysFlock,
    alt: "Turkeys in a farm enclosure",
    label: "Turkeys",
  },
  {
    src: media.guineaFowl,
    alt: "Guinea fowl with chickens in a poultry house",
    label: "Guinea fowl",
  },
] as const;

/** CCTV-style bounding-box tracking visuals. */
export const trackingGallery = [
  {
    src: media.poultryTrackingHud,
    alt: "CCTV-style AI tracking boxes around chickens in a poultry house",
    label: "Live bird tracking",
  },
  {
    src: media.flockTrackingBoxes,
    alt: "Camera feed with detection boxes on a mixed poultry flock",
    label: "Multi-bird detection",
  },
  {
    src: media.birdIdTracking,
    alt: "Close camera view with Bird ID tracking boxes on chickens",
    label: "Bird IDs",
  },
  {
    src: media.aiScanVisualization,
    alt: "AI scan overlay on poultry video",
    label: "Health scan",
  },
] as const;

export const systemGallery = [
  {
    src: media.poultryTrackingHud,
    alt: "AI tracking boxes around birds in a poultry house camera feed",
    label: "Bird tracking",
  },
  {
    src: media.cameraPoultryHouse,
    alt: "Wall camera watching birds in a poultry house",
    label: "House cameras",
  },
  {
    src: media.farmerCameraMonitor,
    alt: "Farmer checking flock health on a phone under house cameras",
    label: "Phone alerts",
  },
  {
    src: media.vetFarmVisit,
    alt: "Vet visiting a poultry farm",
    label: "Vet support",
  },
] as const;

interface FigureAsset {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  source?: string;
}

const thesis = 'https://github.com/collinskayyalakkakam/Structured-Semantic-Reasoning-ObjectNav';

export const figures: Record<string, FigureAsset> = {
  architecture: {
    file: 'system_architecture.svg', width: 1000, height: 495,
    alt: 'Offline RGB-D mapping and online perception supply candidate locations to a controller, which sends decisions to Habitat.',
    caption: 'Semantic memory and live observations provide two cue sources. Habitat executes the selected navigation actions.',
    credit: 'Original project schematic', source: thesis,
  },
  mapping: {
    file: 'semantic_mapping.svg', width: 1000, height: 475,
    alt: 'Posed RGB-D observations become world-frame object instances and searchable records.',
    caption: 'The offline pass transforms RGB-D observations into semantic instances and queryable spatial records.',
    credit: 'Original project schematic', source: thesis,
  },
  reasoning: {
    file: 'navigation_reasoning.svg', width: 1000, height: 545,
    alt: 'A decision hub selects map tracking, vision tracking or exploration, with transitions for recovery and confirmation.',
    caption: 'The controller selects a strategy and revisits it as the available evidence changes.',
    credit: 'Original project schematic', source: thesis,
  },
  success: {
    file: 'success_rate_comparison.png', width: 2343, height: 1443,
    alt: 'Bar chart of simulation success rates: 18.3% hybrid, 14.0% map-guided and 12.7% vision-guided.',
    caption: 'Benchmark success across 3,000 episode records per configuration.',
    credit: 'Original thesis plot', source: thesis + '/blob/main/docs/assets/success_rate_comparison.png',
  },
  proximity: {
    file: 'failure_proximity_histogram.png', width: 2943, height: 1745,
    alt: 'Distributions of terminal distances to the target in failed episodes for the three configurations.',
    caption: 'Final distance distributions for failed episodes. The vertical dashed line marks the 1.0 m distance threshold.',
    credit: 'Original thesis plot', source: thesis + '/blob/main/docs/assets/failure_proximity_histogram.png',
  },
  gp: {
    file: 'gp_ekf_spatial.svg', width: 1000, height: 540,
    alt: 'Gaussian Process motion prediction, LiDAR observations and joint EKF-SLAM correction.',
    caption: 'A learned motion prior and associated LiDAR landmarks update the joint state.',
    credit: 'Original project schematic', source: 'https://github.com/collinskayyalakkakam/Gaussian-Process-EKF-SLAM',
  },
  landmark: {
    file: 'landmark_localization.svg', width: 1000, height: 510,
    alt: 'Map landmarks, scan alignment using AMCL and correction in the custom filter.',
    caption: 'The custom EKF uses known landmarks and AMCL-assisted scan alignment.',
    credit: 'Original project schematic', source: 'https://github.com/collinskayyalakkakam/Landmark-EKF-Localization',
  },
  pnp: {
    file: 'planar_camera_geometry.svg', width: 1000, height: 470,
    alt: 'Projection of points on a planar reference target into a calibrated camera.',
    caption: 'Calibrated projection describes how known object points correspond to image observations.',
    credit: 'Original project schematic', source: 'https://github.com/collinskayyalakkakam/monocular-visual-pose-estimation',
  },
};

export function getFigure(id: string): FigureAsset {
  const figure = figures[id];
  if (!figure) throw new Error(`Unknown portfolio figure: ${id}`);
  return figure;
}

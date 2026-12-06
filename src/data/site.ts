export const identity = {
  name: 'Collins Kayyalakkakam',
  initials: 'CK',
  headline: 'Robotics Engineer · Autonomous Systems, Software & Applied AI',
  location: 'Vienna, Austria',
  institution: 'UAS Technikum Wien',
  github: 'https://github.com/collinskayyalakkakam',
  linkedin: 'https://www.linkedin.com/in/collins-kayyalakkakam-59b2a021b',
  email: null as string | null,
  portrait: null as { src: string; width: number; height: number; alt: string } | null,
  degrees: [
    { title: 'MSc Robotics Engineering', distinction: 'Completed with distinction' },
    { title: 'BSc Mechatronics and Robotics' },
  ],
  introduction: 'I’m a robotics engineer in Vienna working across autonomous systems, software development, computer vision and applied AI. I completed my MSc in Robotics Engineering with distinction at UAS Technikum Wien, where I also earned my BSc in Mechatronics and Robotics.',
  personal: 'I came to engineering from a general academic secondary school. Learning the technical foundations took persistence, and it’s part of why I enjoy getting to grips with unfamiliar problems. Outside engineering, I enjoy video games, a good movie and sports.',
  contact: 'I’m open to engineering opportunities and technical conversations in robotics, software engineering and applied AI.',
};

interface CvTrack {
  role: string;
  english: string | null;
  german: string | null;
}
export const cvTracks: CvTrack[] = [
  { role: 'Robotics Engineering', english: null, german: null },
  { role: 'Software Engineering', english: null, german: null },
  { role: 'AI and Machine Learning Engineering', english: null, german: null },
];

export const expertise = [
  { name: 'Programming and software engineering', detail: 'Python and C++ for robotics, computer vision and experimental analysis.' },
  { name: 'Robotics and simulation', detail: 'ROS, Gazebo and Habitat for sensor integration, simulation and evaluation.' },
  { name: 'State estimation and navigation', detail: 'Extended Kalman filtering, landmark-based SLAM and localization, sensor fusion and motion modeling.' },
  { name: 'Computer vision and applied AI', detail: 'OpenCV, geometric vision, pretrained vision-language models and Gaussian Process regression.' },
  { name: 'Numerical computing and analysis', detail: 'NumPy, SciPy, Eigen, scikit-learn and Matplotlib in project workflows.' },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Solar Pumping' | 'Deep Wells' | 'Electromechanical' | 'Solar Systems';
  location: string;
  wellDepth: string;
  capacity: string;
  client: string;
  year: string;
  image: string;
  summary: string;
}

export const COMPANY_INFO = {
  name: 'MOA Electromechanical Works',
  shortName: 'MOA ELECTROMECHANICAL',
  tagline: 'Solar, Water & Electromechanical Engineering',
  headline: 'YOUR VISION. OUR ENGINEERING.',
  subheadline:
    'MOA Electromechanical Works — Your Integrated Partner for Solar Energy, Deep-Well Pumping, and Industrial Water Infrastructure.',
  phone: '+251 911 482 910',
  phoneHref: 'tel:+251911482910',
  whatsapp: 'https://wa.me/251911482910',
  telegram: 'https://t.me/moaelectromechanical',
  email: 'engineering@moa-electromechanical.com',
  address: 'Bole Sub-City, Industrial & Engineering Corridor, Addis Ababa',
  contractorGrade: 'Grade-1 Electromechanical & Water Works Contractor',
  licenseNo: 'EMW/G1-2026/0419',
};

export const KEY_FIGURES = [
  { value: '140+', label: 'Deep Wells & Pump Stations' },
  { value: '4.8 MW', label: 'Solar PV Capacity Installed' },
  { value: '98.6%', label: 'Measured System Uptime' },
  { value: '15+ YRS', label: 'Field Engineering Track Record' },
];

export const MAIN_SERVICES = [
  {
    id: 'solar-systems',
    title: 'SOLAR SYSTEMS',
    subtitle: 'Design, PV Arrays & Solar Pumping',
    description:
      'End-to-end solar photovoltaic engineering—from irradiance modeling and hybrid off-grid arrays to high-efficiency DC/AC solar pumping stations.',
    path: '/solar-systems',
    image: '/images/3d-solar-system.jpg',
    tag: '01 / ENERGY',
  },
  {
    id: 'water-solutions',
    title: 'WATER SOLUTIONS',
    subtitle: 'Deep Wells, Drilling & Pumping',
    description:
      'Mechanized borehole drilling, hydrogeological siting, submersible multistage pump installation, and municipal or industrial water works construction.',
    path: '/water-solutions',
    image: '/images/3d-deep-well-pump.jpg',
    tag: '02 / WATER',
  },
  {
    id: 'electromechanical',
    title: 'ELECTROMECHANICAL',
    subtitle: 'Supply, Switchgear & Consultancy',
    description:
      'Precision electromechanical supply, MCC control panels, booster skids, BoQ & tender engineering, commissioning, and lifecycle maintenance.',
    path: '/engineering-consultancy',
    image: '/images/3d-control-switchgear.jpg',
    tag: '03 / SYSTEMS',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Eng. Dawit Mekonnen',
    role: 'Principal Electromechanical Engineer',
    credentials: 'M.Sc. Electrical Power & Drives · 16 Years Experience',
    bio: 'Leads MV/LV switchgear architecture, VFD pump drive integration, and turnkey industrial electromechanical commissioning.',
  },
  {
    name: 'Eng. Tigist Alemayehu',
    role: 'Lead Hydrogeologist & Drilling Director',
    credentials: 'M.Sc. Hydrogeology · Licensed Well Engineer',
    bio: 'Oversees geophysical resistivity siting, mechanized DTH/rotary borehole drilling, and aquifer yield testing across diverse formations.',
  },
  {
    name: 'Eng. Samuel Bekele',
    role: 'Solar PV & Pumping Systems Architect',
    credentials: 'B.Sc. Mechanical & Renewable Energy · NABCEP/IEC Aligned',
    bio: 'Designs utility-grade off-grid/hybrid solar PV plants and MPPT solar-powered deep-well pumping stations.',
  },
  {
    name: 'Eng. Hanna Tesfaye',
    role: 'Head of Consultancy, BoQ & QA/QC',
    credentials: 'M.Sc. Hydraulic Engineering · FIDIC Contract Specialist',
    bio: 'Directs feasibility studies, tender & bid documentation, procurement evaluation, and on-site construction supervision.',
  },
];

export const LICENSES = [
  {
    code: 'GRADE-1 EM',
    title: 'Grade-1 Electromechanical Contractor License',
    issuer: 'Ministry of Urban & Infrastructure Development',
    detail: 'Authorized for high-capacity industrial power, pump stations, and electromechanical installations.',
  },
  {
    code: 'WWC-G1',
    title: 'Water Works & Borehole Drilling License',
    issuer: 'Ministry of Water & Energy',
    detail: 'Certified for mechanized deep-well drilling, casing, pump testing, and water supply construction.',
  },
  {
    code: 'PV-CERT',
    title: 'Solar PV Design & Grid/Off-Grid Installer',
    issuer: 'National Energy Authority',
    detail: 'Licensed for commercial, institutional, and solar-water pumping PV systems up to multi-MW scale.',
  },
  {
    code: 'ISO-HSE',
    title: 'QA/QC & Occupational Safety Compliance',
    issuer: 'Aligned with ISO 9001 & IEC 60364 Standards',
    detail: 'Strict adherence to international electrical, hydraulic, and site safety commissioning protocols.',
  },
];

export const MOCK_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Rift Valley Solar Borehole & Elevated Storage',
    category: 'Solar Pumping',
    location: 'Adama Corridor, Oromia',
    wellDepth: '210 m',
    capacity: '45 kWp Solar / 30 kW Submersible Pump (32 m³/h)',
    client: 'AquaPure Bottling Co. (Published with Permission)',
    year: '2025',
    image: '/images/project-solar-borehole.jpg',
    summary:
      'Turnkey hydrogeological survey, 210m mechanized borehole drilling, stainless steel submersible pump, 45 kWp ground-mount solar array with VFD controller, and 150 m³ elevated steel tank.',
  },
  {
    id: 'proj-2',
    title: 'High-Yield Booster & RO Feed Pump Station',
    category: 'Electromechanical',
    location: 'Dukem Industrial Park',
    wellDepth: '185 m (Twin Boreholes)',
    capacity: '2 × 37 kW Centrifugal Skids + MCC Automation',
    client: 'Highland Spring Packaged Water (Published with Permission)',
    year: '2025',
    image: '/images/project-water-plant.jpg',
    summary:
      'Supply, installation, and commissioning of dual variable-speed stainless steel booster skids, PLC/MCC control panels, pressure vessels, and sanitary manifold piping.',
  },
  {
    id: 'proj-3',
    title: 'Regional Hospital Mechanized Deep Well & Backup',
    category: 'Deep Wells',
    location: 'Hawassa, Sidama Region',
    wellDepth: '265 m',
    capacity: '22 kW Electric Submersible + 60 kVA Auto-Transfer',
    client: 'Southern Regional Health Bureau (Published with Permission)',
    year: '2024',
    image: '/images/project-drilling-rig.jpg',
    summary:
      'Deep-aquifer rotary drilling to 265m, geophysical logging, stainless steel Johnson screen installation, 72-hour step-drawdown pump test, and automated hospital reservoir tie-in.',
  },
  {
    id: 'proj-4',
    title: 'University Campus 320 kWp Hybrid Solar Canopy',
    category: 'Solar Systems',
    location: 'Bahir Dar, Amhara Region',
    wellDepth: 'N/A (Campus Microgrid)',
    capacity: '320 kWp PV + 450 kWh LFP Battery Bank',
    client: 'Polytechnic Institute Facility Management (Published with Permission)',
    year: '2025',
    image: '/images/project-hybrid-solar.jpg',
    summary:
      'Structural steel solar canopy, high-efficiency bifacial modules, hybrid inverters, and smart load-shedding switchgear powering engineering labs and campus water pumps.',
  },
  {
    id: 'proj-5',
    title: 'Rural WASH Solar Water Supply Cluster (4 Sites)',
    category: 'Solar Pumping',
    location: 'Borena Zone, Southern Ethiopia',
    wellDepth: '140 m – 195 m',
    capacity: '18.5 kWp – 28 kWp per Borehole',
    client: 'International WASH NGO Partner (Published with Permission)',
    year: '2024',
    image: '/images/project-solar-borehole.jpg',
    summary:
      'Full engineering design, BoQ, tender support, mechanized drilling, and solar DC/AC pumping installation serving 18,000+ community members with zero diesel dependency.',
  },
  {
    id: 'proj-6',
    title: 'Municipal Water Utility Electromechanical Rehab',
    category: 'Electromechanical',
    location: 'Dire Dawa City Administration',
    wellDepth: '240 m',
    capacity: '75 kW Vertical Turbine & Soft-Starter MCC',
    client: 'Municipal Water & Sewerage Office (Published with Permission)',
    year: '2024',
    image: '/images/project-water-plant.jpg',
    summary:
      'Technical audit, procurement evaluation, replacement of aging vertical turbine pumps, harmonic-filtered soft starters, and operator capacity-building training.',
  },
];

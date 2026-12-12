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
  name: 'Worku PLC',
  shortName: 'WORKU PLC',
  tagline: 'Electromechanical and Water Works Contractor',
  headline: 'YOUR VISION. OUR ENGINEERING.',
  subheadline:
    'Worku PLC — Your Integrated Partner for Solar Energy, Deep-Well Pumping, and Industrial Water Infrastructure.',
  phone: '+251928955650',
  phoneHref: 'tel:+251928955650',
  whatsapp: 'https://wa.me/251928955650',
  telegram: 'https://t.me/+251928955650',
  email: 'workuacha@gmail.com',
  address: 'Tana Sub City, Bahir Dar',
  contractorGrade: 'Electromechanical and Water Works Contractor',
  licenseNo: 'AM/BD/TFTBET/03/23290/4809099/2016',
};

export const KEY_FIGURES = [
  { value: '60+', label: 'Deep Well and Pump Station' },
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
    name: 'Eng. Worku Achamyeleh',
    role: 'CEO & Lead Engineer · Principal Electromechanical Engineer, Solar PV & Pumping Systems Architect',
    credentials: 'M.Sc. Electrical Power & Drives · 20+ Years Experience',
    bio: 'Leads MV/LV switchgear architecture, VFD pump drive integration, and turnkey industrial electromechanical commissioning. Designs utility-grade off-grid/hybrid solar PV plants and MPPT solar-powered deep-well pumping stations.',
  },
];

export const LICENSES = [
  {
    code: 'EM-LIC',
    title: 'Electromechanical Contractor License',
    issuer: 'Ministry of Urban & Infrastructure Development',
    detail: 'Authorized for high-capacity industrial power, pump stations, and electromechanical installations.',
  },
  {
    code: 'WWC-LIC',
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
    id: 'proj-snv-1',
    title: 'Wonberia Eyesus Water Supply System',
    category: 'Solar Pumping',
    location: 'Kunzila Area, North Achefer Woreda, North Gojjam',
    wellDepth: 'Community Water Supply System',
    capacity: 'Electrical & Electromechanical Design, Tender & Installation',
    client: 'SNV Ethiopia (Ref: SBD/10844/26)',
    year: '2024 – 2026',
    image: '/images/projects/wonberia-water-supply.jpg',
    summary:
      'Worku PLC delivered electrical and electromechanical design, tender document preparation, procurement evaluation, and installation, monitoring, and technical support for the Wonberia Eyesus water supply system.',
  },
  {
    id: 'proj-snv-2',
    title: 'Sankra Emerging Town Water Supply System',
    category: 'Deep Wells',
    location: 'Sankra, North Achefer Woreda, North Gojjam',
    wellDepth: 'Emerging Town Water Supply Network',
    capacity: 'Electromechanical Design, Procurement & Field Support',
    client: 'SNV Ethiopia (Ref: SBD/10844/26)',
    year: '2024 – 2026',
    image: '/images/projects/sankra-water-station.jpg',
    summary:
      'Worku PLC executed full electrical and electromechanical engineering design, tender specification, procurement document evaluation, and on-site installation monitoring for Sankra Emerging Town.',
  },
  {
    id: 'proj-snv-3',
    title: 'Forhe Estumit Multi-Village Water Supply System',
    category: 'Solar Pumping',
    location: 'Kunzila Corridor, North Achefer Woreda, North Gojjam',
    wellDepth: 'Multi-Village Water Supply Scheme',
    capacity: 'Turnkey Electromechanical Design, Tender & Monitoring',
    client: 'SNV Ethiopia (Ref: SBD/10844/26)',
    year: '2024 – 2026',
    image: '/images/projects/forhe-estumit-multi-village.jpg',
    summary:
      'Worku PLC provided end-to-end electrical and electromechanical system design, tender preparation, procurement evaluation, and installation monitoring for the Forhe Estumit Multi-Village Water Supply System.',
  },
  {
    id: 'proj-nitro-1',
    title: '12-Story (G+12) Commercial Building Electromechanical Design',
    category: 'Electromechanical',
    location: 'Bahir Dar, Amhara Region',
    wellDepth: '12-Story (G+12) Commercial Complex',
    capacity: 'Senior Electrical & Mechanical System Design',
    client: 'Selam & Trade Share Company (via Nitro Engineering PLC · Ref: Nitro.Reg/13/18)',
    year: '2017 E.C. (2024/25)',
    image: '/images/projects/bahir-dar-g12-building.jpg',
    summary:
      'Worku PLC served as senior electromechanical design partner for a 12-floor commercial building, delivering integrated electrical power distribution, water pumping, and mechanical building systems.',
  },
  {
    id: 'proj-nitro-2',
    title: 'B+G+8 Mixed-Use Building Electromechanical Design & Supervision',
    category: 'Electromechanical',
    location: 'Kebele 03, Bahir Dar City',
    wellDepth: '9-Level (B+G+8) Mixed-Use Building',
    capacity: 'Electromechanical Design & Construction Supervision',
    client: 'Getnet Amogne Development (via Nitro Engineering PLC · Ref: Nitro.Reg/13/18)',
    year: '2014 E.C. (2021/22)',
    image: '/images/projects/mixed-use-b-g8-supervision.jpg',
    summary:
      'Worku PLC completed comprehensive electromechanical design and full construction-phase technical supervision and commissioning verification for a B+G+8 mixed-use facility in Bahir Dar.',
  },
  {
    id: 'proj-nitro-3',
    title: 'Regional Building & Infrastructure Electromechanical Installations',
    category: 'Electromechanical',
    location: 'Bahir Dar & Amhara Region',
    wellDepth: 'Multi-Site Commercial & Infrastructure Works',
    capacity: 'Electrical & Mechanical Installation, Testing & Commissioning',
    client: 'Nitro Engineering PLC Partnered Projects (Ref: Nitro.Reg/13/18)',
    year: '2014 E.C. – Present',
    image: '/images/projects/electromechanical-commissioning.jpg',
    summary:
      'Worku PLC has continuously executed electrical and mechanical installations, testing, and commissioning across multiple building and water-infrastructure developments.',
  },
  {
    id: 'proj-dangla-bottling',
    title: 'Dangla Water Bottling Plant Electromechanical & Water Works',
    category: 'Electromechanical',
    location: 'Dangla, Awi Zone, Amhara Region',
    wellDepth: 'Industrial Water Bottling Facility',
    capacity: 'Pumping, Water Handling & Electrical Distribution',
    client: 'Dangla Water Bottling',
    year: 'Completed',
    image: '/images/projects/sankra-water-station.jpg',
    summary:
      'Worku PLC delivered electromechanical and water-works engineering for the Dangla water bottling facility, supporting reliable water pumping, plant water handling, and electrical power distribution.',
  },
  {
    id: 'proj-giyorgis-church',
    title: 'Giyorgis Church Groundwater Extraction & Pumping System',
    category: 'Deep Wells',
    location: 'Giyorgis Church Compound, Amhara Region',
    wellDepth: 'Groundwater Extraction & Pumping',
    capacity: 'Submersible Water Extraction & Control System',
    client: 'Giyorgis Church',
    year: 'Completed',
    image: '/images/projects/wonberia-water-supply.jpg',
    summary:
      'Worku PLC executed groundwater extraction and electromechanical pumping works for Giyorgis Church, providing dependable borehole water abstraction, electrical control, and continuous compound supply.',
  },
];

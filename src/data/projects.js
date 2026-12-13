// These Unsplash images are temporary demos; replace them with approved project assets.
const editorialWorkspace =
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82'
const campaignTeam =
  'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=82'
const digitalTeam =
  'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=82'
const interiorStudy =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=82'
const livingRoom =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=82'
const chairStudy =
  'https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=1400&q=82'
const automotiveDetail =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=82'
const automotiveInterior =
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=82'
const automotiveRoad =
  'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1400&q=82'
const productDetail =
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=82'
const retailDisplay =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=82'
const retailCollection =
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=82'
const analyticsWorkspace =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=82'

export const projectData = [
  {
    slug: 'digital-campaign-study',
    name: 'DIGITAL CAMPAIGN STUDY',
    category: 'DIGITAL MARKETING',
    year: '2025 · Sample',
    client: 'Sample lifestyle brand',
    location: 'India · Sample',
    summary:
      'A launch campaign built around focused audience research and a consistent brand message across paid social, search, and landing-page touchpoints.',
    role: 'Campaign strategy, channel planning, and performance reporting.',
    images: [
      { src: editorialWorkspace, alt: 'Creative workspace with natural light' },
      { src: campaignTeam, alt: 'Marketing team collaborating around a table' },
      { src: analyticsWorkspace, alt: 'Digital analytics dashboard on a laptop' },
    ],
  },
  {
    slug: 'social-content-study',
    name: 'SOCIAL CONTENT STUDY',
    category: 'SOCIAL MEDIA',
    year: '2024 · Sample',
    client: 'Example culture label',
    location: 'India · Sample',
    summary:
      'A social content direction shaped around a clear editorial voice, recurring formats, and audience-first storytelling.',
    role: 'Content direction, publishing plan, and community touchpoints.',
    images: [
      { src: digitalTeam, alt: 'Team reviewing a digital project together' },
      { src: retailDisplay, alt: 'Modern retail display and clothing racks' },
      { src: retailCollection, alt: 'Clothing collection in a bright studio' },
    ],
  },
  {
    slug: 'luxury-automotive-study',
    name: 'LUXURY AUTOMOTIVE STUDY',
    category: 'AUTOMOTIVE MARKETING',
    year: '2024 · Sample',
    client: 'Example automotive group',
    location: 'India · Sample',
    summary:
      'A luxury automotive campaign balancing product storytelling with a considered digital customer journey.',
    role: 'Brand communication, digital content, and customer journey planning.',
    images: [
      { src: automotiveDetail, alt: 'Close view of a modern sports car' },
      { src: automotiveInterior, alt: 'Detail of a premium car interior' },
      { src: automotiveRoad, alt: 'Sports car photographed on a road' },
    ],
  },
  {
    slug: 'brand-experience-study',
    name: 'BRAND EXPERIENCE STUDY',
    category: 'BRAND & CONTENT',
    year: '2023 · Sample',
    client: 'Sample interiors studio',
    location: 'India · Sample',
    summary:
      'A brand experience built around a distinct visual voice, useful editorial content, and a cohesive online presence.',
    role: 'Brand positioning, content themes, and digital experience planning.',
    images: [
      { src: interiorStudy, alt: 'Editorial interior with contemporary furniture' },
      { src: livingRoom, alt: 'Minimal living room with warm neutral tones' },
      { src: chairStudy, alt: 'Sculptural chair in a design studio' },
    ],
  },
  {
    slug: 'performance-marketing-study',
    name: 'PERFORMANCE MARKETING STUDY',
    category: 'PPC & ANALYTICS',
    year: '2025 · Sample',
    client: 'Example retail collective',
    location: 'India · Sample',
    summary:
      'A paid media plan connecting audience segments and campaign structure to a practical measurement and optimization framework.',
    role: 'Paid media planning, analytics setup, and reporting framework.',
    images: [
      { src: analyticsWorkspace, alt: 'Analytics dashboard displayed on a laptop' },
      { src: campaignTeam, alt: 'Team planning a marketing campaign' },
      { src: productDetail, alt: 'Bright product photograph on a studio background' },
    ],
  },
]

export const projectsSectionData = {
  label: 'Selected Work',
  instruction: 'Select a project to view details',
  galleryLabel: 'Project image previews',
  nextLabel: 'Next project',
  backLabel: 'Back to selected work',
  overviewLabel: 'Project overview',
}

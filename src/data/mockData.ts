import type {
  CommunicationRecord,
  DashboardRow,
  HeaderAction,
  MemberRecord,
  MetricDatum,
  MonthId,
  MonthOption,
  StatCardData,
  StoryPointRecord,
  Tone,
  WorkloadRecord,
} from '../types'

export const defaultMonthId: MonthId = '2025-12'

export const monthOptions: MonthOption[] = [
  { id: '2025-06', label: 'Jun 2025', meta: '25' },
  { id: '2025-07', label: 'Jul 2025', meta: '25' },
  { id: '2025-08', label: 'Aug 2025', meta: '25' },
  { id: '2025-09', label: 'Sep 2025', meta: '25' },
  { id: '2025-10', label: 'Oct 2025', meta: '25' },
  { id: '2025-11', label: 'Nov 2025', meta: '15' },
  { id: '2025-12', label: 'Dec 2025', meta: '15' },
]

export const dashboardActions: HeaderAction[] = [
  { label: 'View Source Data' },
  { label: 'Sync Data', icon: 'refresh', variant: 'muted' },
  { label: 'Print Report', icon: 'printer' },
  { label: 'Add Month', icon: 'plus' },
]

export const membersActions: HeaderAction[] = [
  { label: 'View Source Data' },
  { label: 'Add Member', icon: 'plus' },
]

export const metricActions: HeaderAction[] = [
  { label: 'View Source Data' },
  { label: 'Add Month', icon: 'plus' },
]

const monthConfigs: Record<
  MonthId,
  {
    dashboardVisible: number[]
    communicationVisible: number[]
    storyVisible: number[]
    workloadVisible: number[]
    workloadShift: number
    effortsShift: number
    communicationShift: number
    resultShift: number
    clarityShift: number
    responsivenessShift: number
    collaborationShift: number
    storyTotalShift: number
    doneShift: number
  }
> = {
  '2025-06': {
    dashboardVisible: [6, 7, 8, 2, 3, 9],
    communicationVisible: [6, 3, 8, 10, 11, 12],
    storyVisible: [0, 3, 4, 5, 7, 9],
    workloadVisible: [0, 1, 3, 4, 8, 9, 12, 13],
    workloadShift: -12,
    effortsShift: -10,
    communicationShift: -8,
    resultShift: -10,
    clarityShift: -10,
    responsivenessShift: -9,
    collaborationShift: -8,
    storyTotalShift: -6,
    doneShift: -6,
  },
  '2025-07': {
    dashboardVisible: [6, 7, 8, 0, 1, 2, 3],
    communicationVisible: [1, 3, 5, 6, 8, 10, 11, 12],
    storyVisible: [0, 3, 4, 5, 7, 8, 9],
    workloadVisible: [0, 1, 3, 4, 8, 9, 12, 13],
    workloadShift: -9,
    effortsShift: -8,
    communicationShift: -6,
    resultShift: -7,
    clarityShift: -7,
    responsivenessShift: -6,
    collaborationShift: -6,
    storyTotalShift: -4,
    doneShift: -4,
  },
  '2025-08': {
    dashboardVisible: [0, 1, 2, 3, 4, 6, 7, 8],
    communicationVisible: [1, 3, 5, 6, 8, 10, 11, 12, 13],
    storyVisible: [0, 1, 3, 4, 5, 7, 8, 9, 10],
    workloadVisible: [0, 1, 3, 4, 5, 8, 9, 12, 13],
    workloadShift: -6,
    effortsShift: -5,
    communicationShift: -4,
    resultShift: -5,
    clarityShift: -5,
    responsivenessShift: -4,
    collaborationShift: -4,
    storyTotalShift: -3,
    doneShift: -3,
  },
  '2025-09': {
    dashboardVisible: [0, 1, 2, 3, 4, 5, 6, 7],
    communicationVisible: [1, 3, 5, 6, 8, 9, 10, 11, 12, 13],
    storyVisible: [0, 1, 3, 4, 5, 7, 8, 9, 10, 12],
    workloadVisible: [0, 1, 3, 4, 5, 8, 9, 11, 12, 13],
    workloadShift: -3,
    effortsShift: -3,
    communicationShift: -2,
    resultShift: -2,
    clarityShift: -2,
    responsivenessShift: -2,
    collaborationShift: -1,
    storyTotalShift: -1,
    doneShift: -2,
  },
  '2025-10': {
    dashboardVisible: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    communicationVisible: [0, 1, 3, 5, 6, 8, 9, 10, 11, 12, 13],
    storyVisible: [0, 1, 3, 4, 5, 7, 8, 9, 10, 12, 13],
    workloadVisible: [0, 1, 3, 4, 5, 8, 9, 10, 11, 12, 13],
    workloadShift: -1,
    effortsShift: -1,
    communicationShift: -1,
    resultShift: -1,
    clarityShift: -1,
    responsivenessShift: -1,
    collaborationShift: 0,
    storyTotalShift: 0,
    doneShift: -1,
  },
  '2025-11': {
    dashboardVisible: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    communicationVisible: [0, 1, 2, 3, 5, 6, 8, 9, 10, 11, 12, 13],
    storyVisible: [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 12, 13],
    workloadVisible: [0, 1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13],
    workloadShift: 1,
    effortsShift: 0,
    communicationShift: 0,
    resultShift: 1,
    clarityShift: 0,
    responsivenessShift: 0,
    collaborationShift: 1,
    storyTotalShift: 1,
    doneShift: 0,
  },
  '2025-12': {
    dashboardVisible: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    communicationVisible: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    storyVisible: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    workloadVisible: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    workloadShift: 0,
    effortsShift: 0,
    communicationShift: 0,
    resultShift: 0,
    clarityShift: 0,
    responsivenessShift: 0,
    collaborationShift: 0,
    storyTotalShift: 0,
    doneShift: 0,
  },
}

const baseDashboardRows: DashboardRow[] = [
  {
    rank: 1,
    member: 'Gita Kartika',
    position: 'System Analyst',
    level: 'FT',
    team: 'Product & Data',
    workload: { value: '110%', badge: '110', tone: 'green' },
    efforts: { value: '112.5%', badge: '113', tone: 'green' },
    communication: { value: '93.67%', badge: '94', tone: 'green' },
    kpiResult: {
      value: '107.61%',
      badge: '108',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 2,
    member: 'Lady Yuashasa',
    position: 'Quality Assurance',
    level: 'FT',
    team: 'Product & Data',
    workload: { value: '105%', badge: '105', tone: 'green' },
    efforts: { value: '110%', badge: '110', tone: 'green' },
    communication: { value: '93.67%', badge: '94', tone: 'green' },
    kpiResult: {
      value: '104.48%',
      badge: '104',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 3,
    member: 'Amril Azhar',
    position: 'Backend Developer',
    level: 'FT',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '105%', badge: '105', tone: 'green' },
    efforts: { value: '105%', badge: '105', tone: 'green' },
    communication: { value: '92.67%', badge: '93', tone: 'green' },
    kpiResult: {
      value: '102.53%',
      badge: '103',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 4,
    member: 'Robert Akbar',
    position: 'Frontend Developer',
    level: 'FT',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '105%', badge: '105', tone: 'green' },
    efforts: { value: '100%', badge: '100', tone: 'green' },
    communication: { value: '91.33%', badge: '91', tone: 'green' },
    kpiResult: {
      value: '100.52%',
      badge: '101',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 5,
    member: 'Zepri Adi',
    position: 'Backend Developer',
    level: 'FT',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '100%', badge: '100', tone: 'green' },
    efforts: { value: '105%', badge: '105', tone: 'green' },
    communication: { value: '93%', badge: '93', tone: 'green' },
    kpiResult: {
      value: '100.35%',
      badge: '100',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 6,
    member: 'Tria Bagus',
    position: 'WordPress Developer',
    level: 'FT',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '100%', badge: '100', tone: 'green' },
    efforts: { value: '105%', badge: '105', tone: 'green' },
    communication: { value: '92.33%', badge: '92', tone: 'green' },
    kpiResult: {
      value: '100.22%',
      badge: '100',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 7,
    member: 'Mahendra Dwi Purwanto',
    position: 'Project Manager',
    level: 'FT',
    team: 'Product & Data',
    workload: { value: '100%', badge: '100', tone: 'green' },
    efforts: { value: '100%', badge: '100', tone: 'green' },
    communication: { value: '95%', badge: '95', tone: 'green' },
    kpiResult: { value: '99%', badge: '99', tone: 'blue', emphasis: 'link' },
  },
  {
    rank: 8,
    member: 'Rifqi Ardhian',
    position: 'Lead Developer',
    positionTone: 'blue',
    level: 'FT',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '100%', badge: '100', tone: 'green' },
    efforts: { value: '100%', badge: '100', tone: 'green' },
    communication: { value: '95%', badge: '95', tone: 'green' },
    kpiResult: { value: '99%', badge: '99', tone: 'blue', emphasis: 'link' },
  },
  {
    rank: 9,
    member: 'Arfan Karunia',
    position: 'Mobile Developer',
    level: 'Intern',
    levelTone: 'amber',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '95%', badge: '95', tone: 'green' },
    efforts: { value: '90%', badge: '90', tone: 'green' },
    communication: { value: '86.67%', badge: '87', tone: 'amber' },
    kpiResult: {
      value: '91.58%',
      badge: '92',
      tone: 'blue',
      emphasis: 'link',
    },
  },
  {
    rank: 10,
    member: 'Rian Febriansyah',
    position: 'Frontend Developer',
    level: 'FT',
    team: 'Software Engineers',
    teamTone: 'green',
    workload: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    efforts: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    communication: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    kpiResult: { value: '0%', badge: '0', tone: 'gray', emphasis: 'link' },
  },
]

export const membersRows: MemberRecord[] = [
  {
    name: 'Mahendra Dwi Purwanto',
    position: 'Project Manager',
    type: 'Full-time',
    team: 'Product & Data',
    joinDate: 'Feb 26, 2024',
    endDate: 'N/A',
  },
  {
    name: 'Rifqi Ardhian',
    position: 'Lead Developer',
    positionTone: 'blue',
    type: 'Full-time',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Gita Kartika',
    position: 'System Analyst',
    type: 'Full-time',
    team: 'Product & Data',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Lady Yuashasa',
    position: 'Quality Assurance',
    type: 'Full-time',
    team: 'Product & Data',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Amril Azhar',
    position: 'Backend Developer',
    type: 'Full-time',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Rian Febriansyah',
    position: 'Frontend Developer',
    type: 'Full-time',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'Dec 1, 2025',
  },
  {
    name: 'Zepri Adi',
    position: 'Backend Developer',
    type: 'Full-time',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Robert Akbar',
    position: 'Frontend Developer',
    type: 'Full-time',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Tria Bagus',
    position: 'WordPress Developer',
    type: 'Full-time',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'N/A',
  },
  {
    name: 'Aisha Rahmadia Aqilah',
    position: 'System Analyst',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Product & Data',
    joinDate: 'Jan 1, 2025',
    endDate: 'Dec 31, 2025',
  },
  {
    name: 'Afrizal Dwi Septian',
    position: 'System Analyst',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Product & Data',
    joinDate: 'Feb 1, 2025',
    endDate: 'Dec 31, 2025',
  },
  {
    name: 'Larasati Puspita Candra Dewi',
    position: 'Quality Assurance',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Product & Data',
    joinDate: 'Feb 1, 2025',
    endDate: 'Dec 31, 2025',
  },
  {
    name: 'Muhammad Naufal Haidar Setyawan',
    position: 'Mobile Developer',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'Dec 31, 2025',
  },
  {
    name: 'Rizky Arifiansyah',
    position: 'UI/UX Designer',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'Dec 31, 2025',
  },
  {
    name: 'Arfan Karunia',
    position: 'Mobile Developer',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jan 1, 2025',
    endDate: 'Dec 31, 2025',
  },
  {
    name: 'Ariq Mudrik Fakhrudin',
    position: 'Frontend Developer',
    type: 'Intern',
    typeTone: 'amber',
    team: 'Software Engineers',
    teamTone: 'green',
    joinDate: 'Jun 1, 2025',
    endDate: 'Oct 31, 2025',
  },
]

const baseCommunicationRows: CommunicationRecord[] = [
  {
    eid: 13,
    member: 'Muhammad Naufal Haidar Setyawan',
    position: 'Mobile Developer',
    clarity: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    responsiveness: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    collaboration: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    overall: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'link' },
  },
  {
    eid: 8,
    member: 'Robert Akbar',
    position: 'Frontend Developer',
    clarity: { value: '90%', badge: '90', tone: 'green' },
    responsiveness: { value: '92%', badge: '92', tone: 'green' },
    collaboration: { value: '92%', badge: '92', tone: 'green' },
    overall: { value: '91.33%', badge: '91', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 14,
    member: 'Rizky Arifiansyah',
    position: 'UI/UX Designer',
    clarity: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    responsiveness: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    collaboration: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    overall: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'link' },
  },
  {
    eid: 5,
    member: 'Amril Azhar',
    position: 'Backend Developer',
    clarity: { value: '91%', badge: '91', tone: 'green' },
    responsiveness: { value: '92%', badge: '92', tone: 'green' },
    collaboration: { value: '95%', badge: '95', tone: 'green' },
    overall: { value: '92.67%', badge: '93', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 6,
    member: 'Rian Febriansyah',
    position: 'Frontend Developer',
    clarity: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    responsiveness: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    collaboration: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    overall: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'link' },
  },
  {
    eid: 9,
    member: 'Tria Bagus',
    position: 'WordPress Developer',
    clarity: { value: '94%', badge: '94', tone: 'green' },
    responsiveness: { value: '92%', badge: '92', tone: 'green' },
    collaboration: { value: '91%', badge: '91', tone: 'green' },
    overall: { value: '92.33%', badge: '92', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 1,
    member: 'Mahendra Dwi Purwanto',
    position: 'Project Manager',
    clarity: { value: '95%', badge: '95', tone: 'green' },
    responsiveness: { value: '95%', badge: '95', tone: 'green' },
    collaboration: { value: '95%', badge: '95', tone: 'green' },
    overall: { value: '95.00%', badge: '95', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 12,
    member: 'Larasati Puspita Candra Dewi',
    position: 'Quality Assurance',
    clarity: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    responsiveness: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    collaboration: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    overall: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'link' },
  },
  {
    eid: 4,
    member: 'Lady Yuashasa',
    position: 'Quality Assurance',
    clarity: { value: '94%', badge: '94', tone: 'green' },
    responsiveness: { value: '96%', badge: '96', tone: 'green' },
    collaboration: { value: '91%', badge: '91', tone: 'green' },
    overall: { value: '93.67%', badge: '94', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 11,
    member: 'Afrizal Dwi Septian',
    position: 'System Analyst',
    clarity: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    responsiveness: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    collaboration: { value: '0%', badge: '0', tone: 'gray', emphasis: 'muted' },
    overall: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'link' },
  },
  {
    eid: 15,
    member: 'Arfan Karunia',
    position: 'Mobile Developer',
    clarity: { value: '82%', badge: '82', tone: 'amber' },
    responsiveness: { value: '89%', badge: '89', tone: 'amber' },
    collaboration: { value: '89%', badge: '89', tone: 'amber' },
    overall: { value: '86.67%', badge: '87', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 2,
    member: 'Rifqi Ardhian',
    position: 'Lead Developer',
    positionTone: 'blue',
    clarity: { value: '95%', badge: '95', tone: 'green' },
    responsiveness: { value: '95%', badge: '95', tone: 'green' },
    collaboration: { value: '95%', badge: '95', tone: 'green' },
    overall: { value: '95.00%', badge: '95', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 7,
    member: 'Zepri Adi',
    position: 'Backend Developer',
    clarity: { value: '94%', badge: '94', tone: 'green' },
    responsiveness: { value: '91%', badge: '91', tone: 'green' },
    collaboration: { value: '94%', badge: '94', tone: 'green' },
    overall: { value: '93.00%', badge: '93', tone: 'blue', emphasis: 'link' },
  },
  {
    eid: 3,
    member: 'Gita Kartika',
    position: 'System Analyst',
    clarity: { value: '94%', badge: '94', tone: 'green' },
    responsiveness: { value: '91%', badge: '91', tone: 'green' },
    collaboration: { value: '96%', badge: '96', tone: 'green' },
    overall: { value: '93.67%', badge: '94', tone: 'blue', emphasis: 'link' },
  },
]

const baseStoryPointRows: StoryPointRecord[] = [
  {
    eid: 1,
    member: 'Mahendra Dwi Purwanto',
    position: 'Project Manager',
    target: '20',
    total: '20',
    sum: { value: '100.00%', badge: '100', tone: 'green' },
  },
  {
    eid: 6,
    member: 'Rian Febriansyah',
    position: 'Frontend Developer',
    target: '20',
    total: '0',
    sum: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 11,
    member: 'Afrizal Dwi Septian',
    position: 'System Analyst',
    target: '20',
    total: '0',
    sum: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 2,
    member: 'Rifqi Ardhian',
    position: 'Lead Developer',
    positionTone: 'blue',
    target: '20',
    total: '20',
    sum: { value: '100.00%', badge: '100', tone: 'green' },
  },
  {
    eid: 3,
    member: 'Gita Kartika',
    position: 'System Analyst',
    target: '20',
    total: '22.5',
    sum: { value: '112.50%', badge: '113', tone: 'green' },
  },
  {
    eid: 7,
    member: 'Zepri Adi',
    position: 'Backend Developer',
    target: '20',
    total: '21',
    sum: { value: '105.00%', badge: '105', tone: 'green' },
  },
  {
    eid: 10,
    member: 'Aisha Rahmadia Aqilah',
    position: 'System Analyst',
    target: '20',
    total: '0',
    sum: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 4,
    member: 'Lady Yuashasa',
    position: 'Quality Assurance',
    target: '20',
    total: '22',
    sum: { value: '110.00%', badge: '110', tone: 'green' },
  },
  {
    eid: 15,
    member: 'Arfan Karunia',
    position: 'Mobile Developer',
    target: '20',
    total: '18',
    sum: { value: '90.00%', badge: '90', tone: 'green' },
  },
  {
    eid: 5,
    member: 'Amril Azhar',
    position: 'Backend Developer',
    target: '20',
    total: '21',
    sum: { value: '105.00%', badge: '105', tone: 'green' },
  },
  {
    eid: 8,
    member: 'Robert Akbar',
    position: 'Frontend Developer',
    target: '20',
    total: '20',
    sum: { value: '100.00%', badge: '100', tone: 'green' },
  },
  {
    eid: 14,
    member: 'Rizky Arifiansyah',
    position: 'UI/UX Designer',
    target: '20',
    total: '0',
    sum: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 12,
    member: 'Larasati Puspita Candra Dewi',
    position: 'Quality Assurance',
    target: '20',
    total: '0',
    sum: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 13,
    member: 'Muhammad Naufal Haidar Setyawan',
    position: 'Mobile Developer',
    target: '20',
    total: '0',
    sum: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
]

const baseWorkloadRows: WorkloadRecord[] = [
  {
    eid: 8,
    teamBase: 'Robert Akbar',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '21',
    doneRate: { value: '105.00%', badge: '105', tone: 'green' },
  },
  {
    eid: 1,
    teamBase: 'Mahendra Dwi Purwanto',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '20',
    doneRate: { value: '100.00%', badge: '100', tone: 'green' },
  },
  {
    eid: 12,
    teamBase: 'Larasati Puspita Candra Dewi',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '0',
    doneRate: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 9,
    teamBase: 'Tria Bagus',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '20',
    doneRate: { value: '100.00%', badge: '100', tone: 'green' },
  },
  {
    eid: 5,
    teamBase: 'Amril Azhar',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '21',
    doneRate: { value: '105.00%', badge: '105', tone: 'green' },
  },
  {
    eid: 6,
    teamBase: 'Rian Febriansyah',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '0',
    doneRate: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 11,
    teamBase: 'Afrizal Dwi Septian',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '0',
    doneRate: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 14,
    teamBase: 'Rizky Arifiansyah',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '0',
    doneRate: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 2,
    teamBase: 'Rifqi Ardhian',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '20',
    doneRate: { value: '100.00%', badge: '100', tone: 'green' },
  },
  {
    eid: 3,
    teamBase: 'Gita Kartika',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '22',
    doneRate: { value: '110.00%', badge: '110', tone: 'green' },
  },
  {
    eid: 10,
    teamBase: 'Aisha Rahmadia Aqilah',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '0',
    doneRate: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 13,
    teamBase: 'Muhammad Naufal Haidar Setyawan',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '0',
    doneRate: { value: '0.00%', badge: '0', tone: 'gray', emphasis: 'muted' },
  },
  {
    eid: 15,
    teamBase: 'Arfan Karunia',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '19',
    doneRate: { value: '95.00%', badge: '95', tone: 'green' },
  },
  {
    eid: 4,
    teamBase: 'Lady Yuashasa',
    tasks: '20',
    todo: '0',
    progress: '0',
    review: '0',
    done: '21',
    doneRate: { value: '105.00%', badge: '105', tone: 'green' },
  },
]

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(maximum, Math.max(minimum, value))

const getVariance = (index: number, amount: number) => {
  const pattern = [-1.2, 0.8, 1.1, -0.5, 0.4, 0.9, -0.7, 0.6, -0.3, 1.3]
  return pattern[index % pattern.length] * amount
}

const parsePercent = (value: string) => Number(value.replace('%', '')) || 0
const parseCount = (value: string) => Number(value) || 0

const decimalsOf = (value: string) => {
  const normalized = value.replace('%', '')
  return normalized.includes('.') ? normalized.split('.')[1].length : 0
}

const formatPercent = (value: number, decimals: number) =>
  `${value.toFixed(decimals)}%`

const metricTone = (value: number): Tone => {
  if (value <= 0) {
    return 'gray'
  }

  if (value >= 90) {
    return 'green'
  }

  if (value >= 80) {
    return 'amber'
  }

  return 'gray'
}

const createMetricDatum = (
  value: number,
  decimals: number,
  toneMode: 'score' | 'result',
): MetricDatum => {
  const normalized = clamp(value, 0, 140)

  return {
    value: formatPercent(normalized, decimals),
    badge: String(Math.round(normalized)),
    tone: toneMode === 'result' ? (normalized <= 0 ? 'gray' : 'blue') : metricTone(normalized),
    emphasis:
      toneMode === 'result' ? 'link' : normalized <= 0 ? 'muted' : 'default',
  }
}

const getMonthLabel = (monthId: MonthId) =>
  monthOptions.find((month) => month.id === monthId)?.label ?? 'Dec 2025'

const getVisibleItems = <T,>(items: T[], visible: number[]) =>
  visible.map((index) => items[index]).filter(Boolean)

export function getDashboardData(monthId: MonthId) {
  const config = monthConfigs[monthId]

  const rows = getVisibleItems(baseDashboardRows, config.dashboardVisible)
    .map((row, index) => {
      const variance = getVariance(index, 1.4)
      return {
        ...row,
        workload: createMetricDatum(
          parsePercent(row.workload.value) + config.workloadShift + variance,
          decimalsOf(row.workload.value),
          'score',
        ),
        efforts: createMetricDatum(
          parsePercent(row.efforts.value) + config.effortsShift + variance * 0.85,
          decimalsOf(row.efforts.value),
          'score',
        ),
        communication: createMetricDatum(
          parsePercent(row.communication.value) +
            config.communicationShift +
            variance * 0.55,
          decimalsOf(row.communication.value),
          'score',
        ),
        kpiResult: createMetricDatum(
          parsePercent(row.kpiResult.value) + config.resultShift + variance * 0.7,
          decimalsOf(row.kpiResult.value),
          'result',
        ),
      }
    })
    .sort(
      (left, right) =>
        parsePercent(right.kpiResult.value) - parsePercent(left.kpiResult.value),
    )
    .map((row, index) => ({ ...row, rank: index + 1 }))

  const averageScore =
    rows.reduce((total, row) => total + parsePercent(row.kpiResult.value), 0) /
    Math.max(rows.length, 1)
  const topPerformer = rows[0]

  const stats: StatCardData[] = [
    {
      title: 'Total Team Members',
      value: String(rows.length),
      subtitle: 'Active members tracked',
      icon: 'members',
    },
    {
      title: 'Average KPI Score',
      value: formatPercent(averageScore, 2),
      subtitle: 'Team performance average',
      icon: 'trend',
    },
    {
      title: 'Top Performer',
      value: topPerformer?.kpiResult.value ?? '0.00%',
      subtitle: topPerformer?.member ?? 'No data',
      icon: 'award',
    },
  ]

  return {
    stats,
    rows,
    monthLabel: getMonthLabel(monthId),
  }
}

export function getCommunicationData(monthId: MonthId) {
  const config = monthConfigs[monthId]

  return getVisibleItems(baseCommunicationRows, config.communicationVisible).map(
    (row, index) => {
      const variance = getVariance(index, 1.1)
      const clarity = createMetricDatum(
        parsePercent(row.clarity.value) + config.clarityShift + variance,
        decimalsOf(row.clarity.value),
        'score',
      )
      const responsiveness = createMetricDatum(
        parsePercent(row.responsiveness.value) +
          config.responsivenessShift +
          variance * 0.65,
        decimalsOf(row.responsiveness.value),
        'score',
      )
      const collaboration = createMetricDatum(
        parsePercent(row.collaboration.value) +
          config.collaborationShift +
          variance * 0.45,
        decimalsOf(row.collaboration.value),
        'score',
      )

      const overallValue =
        (parsePercent(clarity.value) +
          parsePercent(responsiveness.value) +
          parsePercent(collaboration.value)) /
        3

      return {
        ...row,
        clarity,
        responsiveness,
        collaboration,
        overall: createMetricDatum(overallValue, 2, 'result'),
      }
    },
  )
}

export function getStoryPointData(monthId: MonthId) {
  const config = monthConfigs[monthId]

  return getVisibleItems(baseStoryPointRows, config.storyVisible).map((row, index) => {
    const variance = getVariance(index, 0.9)
    const target = parseCount(row.target)
    const total = clamp(
      parseCount(row.total) + config.storyTotalShift + variance,
      0,
      target + 8,
    )

    return {
      ...row,
      total: total.toFixed(row.total.includes('.') ? 1 : 0),
      sum: createMetricDatum((total / target) * 100, 2, 'score'),
    }
  })
}

export function getWorkloadData(monthId: MonthId) {
  const config = monthConfigs[monthId]

  return getVisibleItems(baseWorkloadRows, config.workloadVisible).map((row, index) => {
    const variance = Math.round(getVariance(index, 1.2))
    const tasks = parseCount(row.tasks)
    const done = clamp(parseCount(row.done) + config.doneShift + variance, 0, tasks + 4)
    const remaining = Math.max(tasks - done, 0)
    const progress = monthId === defaultMonthId ? 0 : Math.min(2, remaining)
    const review = monthId === defaultMonthId ? 0 : Math.min(1, Math.max(remaining - progress, 0))
    const todo =
      monthId === defaultMonthId
        ? 0
        : Math.max(remaining - progress - review, 0)

    return {
      ...row,
      tasks: String(tasks),
      todo: String(todo),
      progress: String(progress),
      review: String(review),
      done: String(done),
      doneRate: createMetricDatum((done / tasks) * 100, 2, 'score'),
    }
  })
}

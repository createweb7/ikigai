// The 11 programme landing pages. Source: docs/IKIGAI_Final_Website_Content_and_Claude_Developer_Brief.docx
// (Part 1 §5). Wording follows the brief; answers written as notes to IKIGAI ("confirm…") are
// phrased for visitors without changing the facts. Anything still to be confirmed is listed in
// docs/launch-checklist.md. Do not add durations, fees, venues or outcomes the brief does not give.
import { photos } from "./photos";
import type { AudienceId, FaqItem, LocationId, Photo, ProgrammeSlug } from "./types";

export type Programme = {
  slug: ProgrammeSlug;
  number: string;
  title: string;
  /** Shorter name for menus and cards */
  shortTitle: string;
  /** Umbrella area (one of the nine), see content/categories.ts */
  category: CategoryId;
  promise: string;
  intro: string;
  audiences: string[];
  outcomes: string[];
  /** Key facts shown under the hero. Only what the brief states. */
  facts: { label: string; value: string }[];
  faqs: FaqItem[];
  hero?: Photo;
  gallery: Photo[];
  /** What the page still needs, shown as a labelled placeholder (brief §11). */
  photoNeeded?: string;
  related: ProgrammeSlug[];
  seo: { title: string; description: string };
  enquiry: { audience?: AudienceId; location?: LocationId };
};

export type CategoryId =
  | "inbound-outbound"
  | "theatre"
  | "game-based"
  | "corporate-industry"
  | "spiritual"
  | "personal-professional"
  | "camping"
  | "tqm"
  | "gsa";

export const programmes: Programme[] = [
  {
    slug: "theatre-based-learning",
    number: "01",
    title: "Theatre-Based Learning",
    shortTitle: "Theatre-Based Learning",
    category: "theatre",
    promise: "Experience stories. Explore perspectives. Build human connection.",
    intro:
      "IKIGAI uses theatre-based learning to create participative experiences that encourage listening, expression, empathy, reflection and connection. Through Playback Theatre, improvisation and other experiential theatre methods, participants explore human experiences and different perspectives in a supportive learning environment.",
    audiences: [
      "Schools and colleges",
      "Corporate teams and organisations",
      "Educators, facilitators and community groups",
      "Public workshop participants",
    ],
    outcomes: [
      "Self-awareness and reflection",
      "Empathy and perspective-taking",
      "Active listening and expression",
      "Interpersonal connection and communication",
    ],
    facts: [
      { label: "Methods", value: "Playback Theatre, improvisation, experiential theatre" },
      { label: "Delivery", value: "On your campus or at a venue, as a workshop or performance" },
      { label: "Duration", value: "A two-day format has been proposed; confirmed for each booking" },
    ],
    faqs: [
      { q: "What is Playback Theatre?", a: "Playback Theatre is an improvisational theatre form in which people share experiences and performers bring those stories to life spontaneously." },
      { q: "Do participants need acting experience?", a: "No prior acting experience is required for a participant workshop, unless a specific programme says otherwise." },
      { q: "Who can attend?", a: "Corporates, schools, colleges, educators, teams and public participants." },
      { q: "Is it a performance or training?", a: "It can be a facilitated theatre experience, a learning workshop or a performance, depending on the programme." },
      { q: "How long is the programme?", a: "Duration depends on the selected format. A two-day format has been proposed; the final schedule is confirmed for each booking." },
      { q: "Can it be conducted on our campus?", a: "Yes, subject to venue suitability and planning." },
      { q: "Can individuals join?", a: "Yes, when a public workshop is listed in Upcoming programmes." },
      { q: "Must participants share personal stories?", a: "No. Sharing is voluntary, and the facilitator explains participation boundaries at the start." },
    ],
    hero: photos.theatreStage,
    gallery: [photos.auditoriumAudience, photos.classroom],
    photoNeeded: "A photo of a Playback Theatre session",
    related: ["on-campus-training-schools-colleges", "emotional-intelligence-training", "negotiation-skills-game"],
    seo: {
      title: "Theatre-Based Learning and Playback Theatre",
      description:
        "Playback Theatre, improvisation and experiential theatre workshops in Chennai for schools, colleges, corporate teams and public participants. Build empathy, listening and connection.",
    },
    enquiry: {},
  },
  {
    slug: "outbound-training-college-students",
    number: "02",
    title: "Outbound Training Camps for College Students",
    shortTitle: "College outbound camps",
    category: "inbound-outbound",
    promise: "Discover yourself. Develop your potential.",
    intro:
      "College outbound camps take learning beyond the classroom. Through facilitated group challenges, outdoor experiences and reflection, students have opportunities to practise leadership, communication, collaboration and problem-solving.",
    audiences: ["Colleges and universities", "Student clubs and departments", "Placement and student-development teams"],
    outcomes: [
      "Leadership and teamwork",
      "Communication and collaboration",
      "Problem-solving and decision-making",
      "Confidence, resilience and adaptability",
      "Self-awareness and responsibility",
    ],
    facts: [
      { label: "Formats", value: "One-day, two-day or three-day, residential or non-residential" },
      { label: "Proposed locations", value: "Kodaikanal, Bengaluru and Andhra Pradesh" },
      { label: "Designed around", value: "Your objectives, student profile, group size and duration" },
    ],
    faqs: [
      { q: "Who can participate?", a: "College students. The suitable year groups and age range are agreed with the institution." },
      { q: "How long are the camps?", a: "Options may include one-day, two-day or three-day formats, subject to venue and programme design." },
      { q: "Where are the camps conducted?", a: "Proposed locations include Kodaikanal, Bengaluru and Andhra Pradesh. The exact venue is confirmed for each programme." },
      { q: "Are the camps residential?", a: "Residential and non-residential formats can be discussed. The selected format is confirmed in the proposal." },
      { q: "What activities are included?", a: "Activities may include team challenges, facilitated learning, outdoor experiences and mild trekking, depending on venue and suitability." },
      { q: "Are transport and accommodation included?", a: "These vary by proposal and venue. The quotation states clearly what is included and what is not." },
      { q: "Can the programme be customised?", a: "Yes. It can be designed around the college's objectives, student profile, group size and duration." },
      { q: "What should students bring?", a: "A participant checklist for the venue and activities is shared before the programme." },
    ],
    hero: photos.collegeCircle,
    gallery: [photos.collegeCircleWide, photos.outboundGroupRock, photos.trekker, photos.selfie],
    related: ["outbound-training-school-students", "on-campus-training-schools-colleges", "outbound-training-corporates"],
    seo: {
      title: "Outbound Training Camps for College Students",
      description:
        "Outbound camps for colleges and universities: facilitated group challenges, outdoor experiences and reflection in Kodaikanal, Bengaluru and Andhra Pradesh. One to three days.",
    },
    enquiry: { audience: "college" },
  },
  {
    slug: "outbound-training-school-students",
    number: "03",
    title: "Outbound Training Camps for School Students",
    shortTitle: "School camps",
    category: "inbound-outbound",
    promise: "Learn. Explore. Grow together.",
    intro:
      "IKIGAI school camps combine age-appropriate outdoor activities, team challenges and guided reflection to help students learn beyond the classroom. Activities are selected according to the students' age group, the school's objectives and venue conditions.",
    audiences: ["Schools and school management teams", "Teachers and coordinators organising student development activities"],
    outcomes: [
      "Confidence and independence",
      "Teamwork and cooperation",
      "Communication and listening",
      "Problem-solving and resilience",
      "Outdoor awareness and responsible participation",
    ],
    facts: [
      { label: "Proposed destinations", value: "Nagalapuram, Kodaikanal and other confirmed venues" },
      { label: "Activities", value: "Chosen for age, mobility, fitness and the venue" },
      { label: "Duration", value: "Proposed to suit the school's objectives and approved itinerary" },
    ],
    faqs: [
      { q: "Which age groups can attend?", a: "Age groups are confirmed for each camp, based on the activities, venue and supervision arrangements." },
      { q: "Are the activities suitable for all students?", a: "Activities are selected according to age, mobility, fitness and individual needs. Please share any relevant requirements before the camp." },
      { q: "Are teachers required to accompany students?", a: "The school and IKIGAI agree on the teacher and facilitator arrangements before confirmation." },
      { q: "What is the duration?", a: "Camp duration is proposed according to the school's objectives and the approved itinerary." },
      { q: "Where are the camps conducted?", a: "Proposed destinations include Nagalapuram, Kodaikanal and other confirmed venues. The actual location is given for each camp." },
      { q: "Are food and accommodation provided?", a: "These depend on the venue and package. All inclusions are confirmed in the proposal." },
      { q: "What safety arrangements are in place?", a: "The supervision, first-aid and emergency arrangements for the venue are shared with the school in detail before booking." },
      { q: "How can a school book a camp?", a: "Send the enquiry form with the age group, number of students, preferred dates and objectives." },
    ],
    hero: photos.campGroup,
    gallery: [photos.trekStream, photos.trekPath, photos.aareHills],
    related: ["outbound-training-college-students", "on-campus-training-schools-colleges", "theatre-based-learning"],
    seo: {
      title: "Outbound Training Camps for School Students",
      description:
        "Age-appropriate outdoor camps for schools: team challenges, guided reflection and outdoor activities at Nagalapuram, Kodaikanal and other confirmed venues.",
    },
    enquiry: { audience: "school" },
  },
  {
    slug: "outbound-training-corporates",
    number: "04",
    title: "Outbound Training for Corporates",
    shortTitle: "Corporate outbound training",
    category: "inbound-outbound",
    promise: "Build stronger teams through shared experiences.",
    intro:
      "IKIGAI corporate outbound training uses facilitated outdoor experiences and structured reflection to help teams strengthen collaboration, communication, trust and leadership. Each programme is customised to the organisation's objectives and participant profile.",
    audiences: ["Corporate organisations", "HR and learning & development teams", "Department heads and leadership teams"],
    outcomes: [
      "Team building and collaboration",
      "Leadership and ownership",
      "Communication and trust",
      "Problem-solving and decision-making",
      "Resilience and adaptability",
    ],
    facts: [
      { label: "Proposed format", value: "A three-day residential framework; other formats can be discussed" },
      { label: "Proposed locations", value: "Kodaikanal, Bengaluru and Andhra Pradesh" },
      { label: "Customised to", value: "Objectives, group size, participant profile, duration and location" },
    ],
    faqs: [
      { q: "What is corporate outbound training?", a: "A facilitated learning experience away from the usual workplace, using activities and reflection to support team and individual development." },
      { q: "Can the programme be customised?", a: "Yes. Objectives, group size, participant profile, duration and location are all considered in the design." },
      { q: "Where are programmes conducted?", a: "Proposed locations include Kodaikanal, Bengaluru and Andhra Pradesh. The exact venue is confirmed for each proposal." },
      { q: "Is it a residential programme?", a: "A three-day residential framework is available as a proposed format. Other formats can be discussed." },
      { q: "Does it include trekking or adventure activities?", a: "Mild trekking and outdoor activities may be included, depending on venue, weather and participant suitability." },
      { q: "Can you address specific team challenges?", a: "Yes. Share your objectives and current challenges in the enquiry so the programme can be scoped to them." },
      { q: "Are transport, food and accommodation included?", a: "These vary by proposal and venue and are itemised in the quotation." },
      { q: "How do we request a proposal?", a: "Share the participant count, objectives, preferred dates, duration and location through the enquiry form." },
    ],
    hero: photos.trekker,
    gallery: [photos.valley, photos.campfire, photos.boardroomSession],
    photoNeeded: "A photo from a corporate outbound programme",
    related: ["emotional-intelligence-training", "workplace-behaviour-training", "outbound-training-business-groups"],
    seo: {
      title: "Corporate Outbound Training and Team Building",
      description:
        "Facilitated outdoor team-building and leadership programmes for corporates, customised to your objectives. A three-day residential framework in Kodaikanal, Bengaluru or Andhra Pradesh.",
    },
    enquiry: { audience: "corporate" },
  },
  {
    slug: "outbound-training-business-groups",
    number: "05",
    title: "Outbound Training for Business Groups",
    shortTitle: "Business groups: BNI, Rotary",
    category: "inbound-outbound",
    promise: "Strengthen fellowship. Build meaningful connections.",
    intro:
      "IKIGAI designs outbound experiences for business communities such as BNI, Rotary Clubs and professional associations. The programme combines group activities, shared challenges and facilitated reflection to encourage fellowship, trust and stronger professional relationships.",
    audiences: [
      "BNI chapters and business networking groups",
      "Rotary Clubs and service organisations",
      "Professional associations and business communities",
    ],
    outcomes: [
      "Fellowship and relationship building",
      "Trust and collaboration",
      "Communication and mutual understanding",
      "Leadership and group participation",
      "Shared experiences and networking",
    ],
    facts: [
      { label: "Formats", value: "A one-day outing or a residential camp, discussed with your group" },
      { label: "Proposed locations", value: "Nagalapuram, Kodaikanal, Bengaluru and other confirmed venues" },
      { label: "Includes", value: "Facilitated activities with time for informal networking" },
    ],
    faqs: [
      { q: "Who can book this programme?", a: "Business groups, BNI chapters, Rotary Clubs and other professional associations." },
      { q: "Can the programme be designed for our group?", a: "Yes. Activities and duration are adapted to the group's size, objectives and participant profile." },
      { q: "Can it be a one-day outing or a residential camp?", a: "Either. The format is discussed according to the group's requirements and venue availability." },
      { q: "Where can the programme be conducted?", a: "Proposed locations include Nagalapuram, Kodaikanal, Bengaluru and other venues, subject to confirmation." },
      { q: "Can we include fellowship and networking time?", a: "Yes. The schedule can balance facilitated activities with time for informal interaction." },
      { q: "Are meals and transport included?", a: "These depend on the selected venue and proposal, and are confirmed before booking." },
      { q: "Can we organise a private programme?", a: "Yes. Private group enquiries are welcome." },
      { q: "How do we book?", a: "Share your group name, participant count, preferred date, location and objectives through the enquiry form." },
    ],
    hero: photos.campusHills,
    gallery: [photos.roadsideGroup, photos.campfire, photos.aareHills],
    photoNeeded: "A photo from a BNI, Rotary or association programme",
    related: ["outbound-training-corporates", "negotiation-skills-game", "money-intelligence-cash-flow-game"],
    seo: {
      title: "Outbound Programmes for BNI, Rotary and Business Groups",
      description:
        "Fellowship and team experiences for BNI chapters, Rotary Clubs and professional associations: one-day outings or residential camps at Nagalapuram, Kodaikanal or Bengaluru.",
    },
    enquiry: { audience: "business-group" },
  },
  {
    slug: "on-campus-training-schools-colleges",
    number: "06",
    title: "On-Campus Inbound Training for Schools & Colleges",
    shortTitle: "On-campus training",
    category: "inbound-outbound",
    promise: "Essential life skills for learning, life and work.",
    intro:
      "IKIGAI delivers interactive training at school and college campuses. Sessions can be designed for students, specific classes, departments or larger groups, with content suited to their age, learning stage and institutional objectives.",
    audiences: [
      "Schools and school students",
      "Colleges and university students",
      "Student development and placement teams",
      "Teachers and educators, where relevant",
    ],
    outcomes: [
      "Communication and interpersonal skills",
      "Confidence and self-awareness",
      "Teamwork and collaboration",
      "Decision-making and problem-solving",
      "Campus readiness and professional preparation",
    ],
    facts: [
      { label: "Where", value: "At your school, college or another approved venue" },
      { label: "Formats", value: "A workshop, half-day, full-day or a series of sessions" },
      { label: "Topics", value: "Communication, confidence, teamwork, emotional intelligence, life skills, campus readiness" },
    ],
    faqs: [
      { q: "What is on-campus inbound training?", a: "Training conducted at the school or college premises, or at another venue the institution approves." },
      { q: "Which topics can be covered?", a: "Topics may include communication, confidence, teamwork, emotional intelligence, life skills and campus readiness." },
      { q: "Can sessions be designed for different age groups?", a: "Yes. Content and activities are adapted to the age, class level and learning needs." },
      { q: "What is the duration?", a: "It can be planned as a workshop, half-day, full-day or a series of sessions, by agreement." },
      { q: "Can the programme be conducted for an entire class or institution?", a: "Yes, subject to venue capacity, group size and facilitation requirements." },
      { q: "Which languages are available?", a: "Language options depend on the programme and facilitator availability. Tell us your preferred language when you enquire." },
      { q: "Do you provide a proposal?", a: "Yes. Share the student profile, objectives, group size, dates and venue details." },
      { q: "How can we invite IKIGAI?", a: "Use the enquiry form or WhatsApp to discuss the programme." },
    ],
    hero: photos.classroom,
    gallery: [photos.auditoriumWide, photos.auditoriumAudience, photos.theatreStage],
    related: ["outbound-training-college-students", "outbound-training-school-students", "theatre-based-learning"],
    seo: {
      title: "On-Campus Life Skills Training for Schools and Colleges",
      description:
        "Interactive life-skills training at your school or college: communication, confidence, teamwork, emotional intelligence and campus readiness, as workshops or a series of sessions.",
    },
    enquiry: { location: "premises" },
  },
  {
    slug: "emotional-intelligence-training",
    number: "07",
    title: "Corporate Training – Emotional Intelligence",
    shortTitle: "Emotional Intelligence",
    category: "corporate-industry",
    promise: "Understand yourself. Work better with others.",
    intro:
      "IKIGAI's Emotional Intelligence training helps participants explore self-awareness, emotional regulation, empathy and relationship skills in the workplace. Sessions use practical examples, reflection and participative activities relevant to professional situations.",
    audiences: ["Corporate employees and teams", "Managers and emerging leaders", "Customer-facing and operational teams"],
    outcomes: [
      "Self-awareness",
      "Understanding and managing emotions",
      "Empathy and perspective-taking",
      "Relationship management",
      "Constructive communication and collaboration",
    ],
    facts: [
      { label: "Delivery", value: "Inbound, at your premises" },
      { label: "Methods", value: "Scenarios, discussion, reflection and participative activities" },
      { label: "Duration", value: "Agreed according to objectives and participant numbers" },
    ],
    faqs: [
      { q: "What is emotional intelligence training?", a: "A learning programme focused on recognising emotions, understanding their impact and responding constructively at work." },
      { q: "Who should attend?", a: "Employees, managers, team leaders and customer-facing staff, depending on the organisation's objectives." },
      { q: "Is it suitable for first-time managers?", a: "Yes. Content can be adapted for emerging leaders and experienced managers." },
      { q: "Is the training practical?", a: "Yes. The programme can include scenarios, discussions, reflection and participative activities." },
      { q: "Can it be customised to our workplace?", a: "Yes. Examples and activities can be aligned with your work environment." },
      { q: "How long is the programme?", a: "Duration is agreed according to the learning objectives and participant numbers." },
      { q: "Can it be conducted at our premises?", a: "Yes, as inbound training." },
      { q: "How do we request a proposal?", a: "Share the participant profile, expected outcomes, preferred duration and location." },
    ],
    hero: photos.eiSession,
    gallery: [photos.boardroomSession, photos.meetingPanorama],
    related: ["workplace-behaviour-training", "outbound-training-corporates", "theatre-based-learning"],
    seo: {
      title: "Emotional Intelligence Training for Corporates",
      description:
        "Practical emotional intelligence training for employees, managers and customer-facing teams: self-awareness, managing emotions, empathy and relationship skills at work.",
    },
    enquiry: { audience: "corporate", location: "premises" },
  },
  {
    slug: "guest-service-associate-training",
    number: "08",
    title: "Guest Service Associate (GSA) Training",
    shortTitle: "Guest Service Associate (GSA)",
    category: "gsa",
    promise: "Create better guest experiences.",
    intro:
      "IKIGAI's Guest Service Associate training is designed for hotels, resorts and hospitality organisations. It focuses on professional behaviour and the everyday skills required to deliver attentive, respectful and consistent guest service.",
    audiences: ["Hotels and resorts", "Guest-facing hospitality teams", "New recruits and existing service employees"],
    outcomes: [
      "Professional grooming and presentation",
      "Guest interaction and communication",
      "Customer handling and service etiquette",
      "Teamwork and workplace discipline",
      "Handling feedback and service situations",
    ],
    facts: [
      { label: "Delivery", value: "Inbound, at your hotel or resort" },
      { label: "Topics", value: "Grooming, guest interaction, etiquette, customer handling, teamwork" },
      { label: "Duration", value: "Depends on the scope and shift arrangements" },
    ],
    faqs: [
      { q: "What does GSA mean?", a: "GSA stands for Guest Service Associate." },
      { q: "Who should attend?", a: "Guest-facing staff in hotels, resorts and hospitality organisations." },
      { q: "Is it suitable for new employees?", a: "Yes. It can be adapted for new recruits as well as existing employees." },
      { q: "What topics are covered?", a: "Topics may include grooming, guest interaction, communication, service etiquette, customer handling and teamwork." },
      { q: "Can the content be customised to our property?", a: "Yes. Training can reflect your property's service standards, guest profile and operating environment." },
      { q: "Can training be conducted at our hotel or resort?", a: "Yes, as inbound training at your premises." },
      { q: "What is the duration?", a: "Duration depends on the training scope and shift arrangements." },
      { q: "How can we arrange GSA training?", a: "Share the property type, participant count, roles, training objectives and preferred dates." },
    ],
    hero: photos.gsaCircle,
    gallery: [photos.gsaActivity, photos.gsaCups, photos.gsaPartner],
    related: ["workplace-behaviour-training", "emotional-intelligence-training", "on-campus-training-schools-colleges"],
    seo: {
      title: "Guest Service Associate (GSA) Training for Hotels and Resorts",
      description:
        "GSA training for hotels, resorts and hospitality teams at your property: grooming, guest interaction, service etiquette, customer handling and teamwork.",
    },
    enquiry: { audience: "hotel", location: "premises" },
  },
  {
    slug: "workplace-behaviour-training",
    number: "09",
    title: "Workplace Behaviour & Professional Effectiveness",
    shortTitle: "Workplace behaviour",
    category: "corporate-industry",
    promise: "Build the behaviours that strengthen workplace performance.",
    intro:
      "IKIGAI's workplace behaviour programmes help employees understand professional expectations and apply effective behaviours in everyday work. Training can be adapted for technicians, electricians, plumbers, carpenters, supervisors, service teams and other operational roles.",
    audiences: [
      "Factories and industrial organisations",
      "Technicians and field-service teams",
      "Electricians, plumbers and carpenters",
      "Supervisors and operational employees",
      "Customer-facing service teams",
    ],
    outcomes: [
      "Professional attitude and work discipline",
      "Communication and customer handling",
      "Teamwork and coordination",
      "Safety awareness, quality and accountability",
      "Responsibility and workplace effectiveness",
    ],
    facts: [
      { label: "Delivery", value: "Inbound, at your premises" },
      { label: "Duration", value: "A one-day format has been proposed before; final duration depends on scope" },
      { label: "Adapted to", value: "Job roles and department-specific expectations" },
    ],
    faqs: [
      { q: "Who is this programme designed for?", a: "Employees, technicians, supervisors and operational or customer-facing teams." },
      { q: "Can it be customised for different departments?", a: "Yes. Examples and scenarios are adapted to job roles and department-specific expectations." },
      { q: "Can the training be delivered in Tamil?", a: "Language options are confirmed according to the facilitator and programme. Tell us your preferred language when you enquire." },
      { q: "How long is the programme?", a: "A one-day format has been proposed before; the final duration depends on scope and participant requirements." },
      { q: "Can it address customer complaints and workplace discipline?", a: "The programme can focus on communication, service behaviour, accountability and professional conduct." },
      { q: "Can training be conducted at our premises?", a: "Yes, as inbound training." },
      { q: "Can you provide follow-up or orientation sessions?", a: "Follow-up options can be discussed and included in the proposal if required." },
      { q: "How do we request a proposal?", a: "Share the roles, participant count, key workplace challenges, language and preferred dates." },
    ],
    hero: photos.boardroomSession,
    gallery: [photos.gsaCups, photos.gsaPartner, photos.meetingPanorama],
    related: ["emotional-intelligence-training", "guest-service-associate-training", "outbound-training-corporates"],
    seo: {
      title: "Workplace Behaviour and Professional Effectiveness Training",
      description:
        "Workplace behaviour training for factories, technicians, supervisors and service teams: work discipline, communication, customer handling, safety awareness and accountability.",
    },
    enquiry: { audience: "corporate", location: "premises" },
  },
  {
    slug: "negotiation-skills-game",
    number: "10",
    title: "Game-Based Learning – Negotiation Skills",
    shortTitle: "Negotiation Game",
    category: "game-based",
    promise: "Learn to negotiate through play and practice.",
    intro:
      "IKIGAI uses facilitated negotiation games and simulations to help participants practise communication, listening, decision-making and managing competing interests. Participants explore how preparation, questions, options and collaboration can influence outcomes.",
    audiences: [
      "College students and young professionals",
      "Corporate teams and managers",
      "Entrepreneurs and business groups",
      "Public workshop participants",
    ],
    outcomes: [
      "Negotiation preparation and strategy",
      "Active listening and questioning",
      "Understanding interests and trade-offs",
      "Conflict management",
      "Creating mutually beneficial outcomes",
    ],
    facts: [
      { label: "Format", value: "A facilitated game or simulation, with a debrief" },
      { label: "Experience needed", value: "None; designed for beginners and experienced participants" },
      { label: "Duration", value: "Depends on the game design, group size and debrief" },
    ],
    faqs: [
      { q: "What is game-based negotiation learning?", a: "A facilitated simulation in which participants practise negotiation in a structured, interactive scenario." },
      { q: "Do participants need prior negotiation experience?", a: "No. The session can be designed for beginners as well as experienced participants." },
      { q: "Who can participate?", a: "Students, professionals, entrepreneurs, managers and business groups." },
      { q: "What skills can participants practise?", a: "Listening, questioning, preparation, decision-making, managing differences and exploring agreements." },
      { q: "How long is a session?", a: "Duration depends on the game design, group size and debriefing requirements." },
      { q: "Can it be conducted for a corporate team?", a: "Yes. The simulation can be adapted to your organisation's learning objectives." },
      { q: "Can individuals join a public session?", a: "Yes, when public dates are listed in Upcoming programmes." },
      { q: "Is this legal or commercial negotiation advice?", a: "No. It is a learning activity and does not replace professional legal or commercial advice." },
    ],
    gallery: [],
    photoNeeded: "A photo of a Negotiation Game session",
    related: ["money-intelligence-cash-flow-game", "outbound-training-business-groups", "emotional-intelligence-training"],
    seo: {
      title: "Negotiation Skills Through Game-Based Learning",
      description:
        "Facilitated negotiation games and simulations for students, professionals, managers and business groups: practise preparation, listening, trade-offs and conflict management.",
    },
    enquiry: {},
  },
  {
    slug: "money-intelligence-cash-flow-game",
    number: "11",
    title: "Game-Based Learning – Money Intelligence",
    shortTitle: "Money Intelligence: Cash Flow Game",
    category: "game-based",
    promise: "Experience money decisions. Build financial awareness.",
    intro:
      "The Cash Flow Game is an interactive learning simulation that gives participants opportunities to explore money choices, income, expenses, assets, liabilities and financial decision-making in a game environment. The focus is on financial awareness and learning through experience.",
    audiences: ["College students and young adults", "Entrepreneurs and professionals", "Corporate groups", "Individuals joining public sessions"],
    outcomes: [
      "Understanding income and expenses",
      "Exploring assets and liabilities",
      "Financial awareness and decision-making",
      "Thinking about multiple income sources",
      "Reflecting on money habits and choices",
    ],
    facts: [
      { label: "Format", value: "A facilitated board-game simulation" },
      { label: "Experience needed", value: "No financial expertise for an introductory session" },
      { label: "Sessions", value: "Public sessions and private sessions for organisations" },
    ],
    faqs: [
      { q: "What is the Cash Flow Game?", a: "An interactive financial learning simulation in which participants make decisions in game-based money and life scenarios." },
      { q: "Do I need financial knowledge?", a: "No prior financial expertise is required for a facilitated introductory session." },
      { q: "Is it financial or investment advice?", a: "No. It is a learning experience, not personal investment advice." },
      { q: "Who can participate?", a: "Individuals, students, entrepreneurs, professionals and corporate groups, depending on the session design." },
      { q: "How long does it take?", a: "Duration depends on group size and facilitation format, and is given for each event." },
      { q: "Can an organisation book a private session?", a: "Yes. Organisations and institutions can enquire about customised sessions." },
      { q: "Can I join individually?", a: "Yes, when public session dates are listed in Upcoming programmes." },
      { q: "Will the game guarantee financial success?", a: "No. It is an educational simulation that encourages financial awareness and reflection; it does not guarantee financial outcomes." },
    ],
    hero: photos.cashFlow,
    gallery: [],
    related: ["negotiation-skills-game", "outbound-training-business-groups", "on-campus-training-schools-colleges"],
    seo: {
      title: "Money Intelligence: The Cash Flow Game",
      description:
        "Play the Cash Flow Game with IKIGAI in Chennai: an interactive simulation to explore income, expenses, assets, liabilities and money decisions. Public and private sessions.",
    },
    enquiry: {},
  },
];

export const enquireLabel = "Enquire about this programme";

export function getProgramme(slug: string) {
  return programmes.find((p) => p.slug === slug);
}

export function programmesIn(category: CategoryId) {
  return programmes.filter((p) => p.category === category);
}

/** "How IKIGAI programmes work": from the About text in the brief (§10). */
export const method = {
  heading: "How the learning works",
  intro: "We believe meaningful learning happens when people participate, experience, reflect and apply.",
  steps: [
    { title: "Participate", text: "Everyone takes an active part, from the first activity." },
    { title: "Experience", text: "Theatre, games, outdoor activities and structured training create situations to learn from." },
    { title: "Reflect", text: "Participants reflect on their actions and discover solutions themselves." },
    { title: "Apply", text: "The learning is carried back into personal and professional life." },
  ],
};

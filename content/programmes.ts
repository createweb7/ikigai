// The 11 programme landing pages. Source: docs/IKIGAI_Final_Website_Content_and_Claude_Developer_Brief.docx
// (Part 1 §5). Wording follows the brief; answers written as notes to IKIGAI ("confirm…") are
// phrased for visitors without changing the facts. Anything still to be confirmed is listed in
// docs/launch-checklist.md. Do not add durations, fees, venues or outcomes the brief does not give.
import { photos } from "./photos";
import { site } from "./site";
import type { AudienceId, FaqItem, LocationId, Photo, ProgrammeSlug } from "./types";

export type Programme = {
  slug: ProgrammeSlug;
  number: string;
  title: string;
  /** Shorter name for menus and cards */
  shortTitle: string;
  /** One line under the title in the programme list (client's list of the 11, 18 Dec 2026). */
  descriptor: string;
  /** Umbrella area (one of the nine), see content/categories.ts */
  category: CategoryId;
  promise: string;
  intro: string;
  /** Who it is for: a plain line, or a title with a sentence (the detailed client pages). */
  audiences: (string | { title: string; text: string })[];
  outcomes: string[];
  /** Overrides "Learning outcomes / What participants take back". */
  outcomesLabel?: { eyebrow: string; heading: [string, string] };
  outcomesNote?: string;
  /** The rest of the pages are optional: only the programmes with a detailed client page have them. */
  overview?: { heading: [string, string]; paragraphs: string[] };
  benefits?: { title: string; text: string }[];
  stories?: { eyebrow: string; heading: [string, string]; paragraphs: string[] }[];
  venues?: { title: string; text: string }[];
  /** Space and timing a host venue must provide. */
  requirements?: string[];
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

const trainingSpaceAddress = site.trainingSpace.address;

export const programmes: Programme[] = [
  {
    // Rebuilt 18 Dec 2026 from IKIGAI_Theatre_Based_Learning_Landing_Page.docx (the client's
    // detailed page). Playback Theatre and the voluntary-sharing answer come from the final brief.
    slug: "theatre-based-learning",
    number: "01",
    title: "Theatre-Based Learning",
    shortTitle: "Theatre-Based Learning",
    descriptor: "Playback Theatre and experiential theatre",
    category: "theatre",
    promise: "Build people. Build teams. Build a stronger organisation.",
    intro:
      "A 2-day experiential workshop for corporates and students. Through theatre games, role plays, real-life workplace scenarios and creative group activities, participants learn to understand themselves, communicate effectively, collaborate better and respond confidently to workplace challenges.",
    overview: {
      heading: ["Unlock human potential through", "the power of theatre"],
      paragraphs: [
        "Theatre-Based Learning is a powerful, activity-based workshop that uses the tools and practices of theatre to develop essential workplace skills. It helps strengthen workplace relationships and build emotionally intelligent teams.",
        "At IKIGAI, we believe that people learn best when they experience, participate and reflect. This workshop transforms learning into an engaging and memorable experience.",
      ],
    },
    audiences: [
      { title: "Corporate teams", text: "Improve collaboration, communication and interpersonal relationships." },
      { title: "Leadership development", text: "Develop empathy, confidence, communication and people-management abilities." },
      { title: "Employee engagement", text: "Create stronger connections, encourage participation and improve team interactions." },
      { title: "Organisational culture building", text: "Promote trust, openness, collaboration and a positive workplace environment." },
    ],
    outcomesLabel: { eyebrow: "Workshop highlights", heading: ["What happens in", "the room"] },
    outcomes: [
      "Theatre games and role plays",
      "Real-life workplace scenarios",
      "Group activities and creative exercises",
      "Guided reflection and actionable insights",
    ],
    outcomesNote:
      "Participants don't just listen to concepts. They actively participate, experiment, collaborate and discover practical ways to apply their learning in the workplace.",
    benefits: [
      { title: "Build emotional intelligence", text: "Develop greater self-awareness, empathy and the ability to understand and manage emotions. Strengthen interpersonal relationships and workplace connections." },
      { title: "Enhance communication", text: "Improve verbal and non-verbal communication, active listening and the ability to express ideas clearly and confidently." },
      { title: "Boost creativity and problem solving", text: "Think differently, explore new perspectives, adapt to situations and respond creatively to real-time challenges." },
      { title: "Strengthen team spirit", text: "Build trust, collaboration and shared ownership through activities that encourage people to work together towards common goals." },
      { title: "Build confidence and presence", text: "Overcome inhibitions, express yourself effectively and develop confidence in interacting with others." },
      { title: "Improve self-awareness and wellbeing", text: "Recognise emotions, manage stress and develop a positive approach towards yourself and others." },
    ],
    stories: [
      {
        eyebrow: "Why theatre-based learning?",
        heading: ["People don't just learn about teamwork.", "They experience it."],
        paragraphs: [
          "Traditional training often focuses on explaining concepts. Theatre-Based Learning creates opportunities for participants to experience those concepts.",
          "By using movement, expression, improvisation, role play and group interaction, participants explore different perspectives and discover their own strengths and areas for improvement.",
          "It creates a safe and engaging learning environment where people can experiment, express themselves and learn from one another.",
        ],
      },
    ],
    facts: [
      { label: "Duration", value: "2 consecutive days" },
      { label: "Timings", value: "9:00 AM – 5:00 PM" },
      { label: "Batch size", value: "20–30 participants" },
      { label: "Where", value: "At IKIGAI, Kodambakkam, or your office" },
    ],
    venues: [
      { title: "At IKIGAI, our training space", text: trainingSpaceAddress },
      { title: "At your office", text: "We bring the Theatre-Based Learning experience directly to your organisation's premises." },
    ],
    requirements: [
      "Minimum open space: 15 ft × 20 ft (20 ft × 20 ft is ideal).",
      "The space should be free of furniture, tables and chairs, to allow movement and group activities.",
      "Training hours: 9:00 AM to 5:00 PM, on two consecutive days.",
      "Ideal batch size: 20–30 participants.",
    ],
    faqs: [
      { q: "What is Theatre-Based Learning?", a: "Theatre-Based Learning is an experiential training approach that uses theatre techniques such as games, role plays, improvisation and creative activities to develop interpersonal, behavioural and workplace skills." },
      { q: "Is this a theatre or acting training programme?", a: "No. This is not a professional acting course. Theatre techniques are used as tools for personal development, communication, emotional intelligence and team building." },
      { q: "Who can participate in this workshop?", a: "The programme is designed for corporate employees, team leaders, managers, supervisors and leadership teams. It is suitable for participants across different departments and experience levels." },
      { q: "What is the duration of the programme?", a: "The programme is conducted over two consecutive days, from 9:00 AM to 5:00 PM each day, providing time for activities, group interaction, reflection and learning." },
      { q: "Do participants need previous theatre or acting experience?", a: "Not at all. No prior theatre experience or acting skills are required. All activities are designed to encourage participation at an individual comfort level." },
      { q: "What skills will participants develop?", a: "Participants work on emotional intelligence, communication, active listening, creativity, problem-solving, confidence, self-awareness, empathy and teamwork." },
      { q: "How is this different from conventional corporate training?", a: "Instead of relying primarily on lectures and presentations, this workshop involves participants in interactive experiences. They learn by doing, observing, reflecting and collaborating." },
      { q: "Can the workshop be conducted at our company premises?", a: "Yes. IKIGAI conducts the workshop at its training space in Kodambakkam, Chennai, or at your office premises, depending on your preference." },
      { q: "What space do we need at our office?", a: "An open space of at least 15 ft × 20 ft (20 ft × 20 ft is ideal), free of furniture, tables and chairs so that participants can move and work in groups." },
      { q: "Is the programme suitable for leadership development?", a: "Yes. Theatre-based activities provide opportunities to explore communication, empathy, decision-making, confidence and team interactions, making the programme relevant to leadership development." },
      { q: "How many employees can participate?", a: "We recommend 20 to 30 participants per batch to ensure meaningful interaction, active participation and an effective learning experience for everyone." },
      { q: "Can the workshop be customised for our organisation?", a: "Yes. The workshop can be customised to suit your organisation's objectives, employee profile and specific training requirements." },
      { q: "What is Playback Theatre?", a: "Playback Theatre is an improvisational theatre form in which people share experiences and performers bring those stories to life spontaneously." },
      { q: "Must participants share personal stories?", a: "No. Sharing is voluntary, and the facilitator explains participation boundaries at the start." },
      { q: "How can we book a workshop?", a: "Send an enquiry with the form on this page, or call Suresh Ramakrishnan on 95000 16622, to discuss your requirements and schedule a programme." },
    ],
    hero: photos.theatreStage,
    gallery: [photos.auditoriumAudience, photos.classroom],
    photoNeeded: "A photo of a Playback Theatre session",
    related: ["emotional-intelligence-training", "workplace-behaviour-training", "on-campus-training-schools-colleges"],
    seo: {
      title: "Theatre-Based Learning for Corporates in Chennai",
      description:
        "Transform your teams through IKIGAI's 2-day Theatre-Based Learning workshop. Build emotional intelligence, communication, creativity and teamwork.",
    },
    enquiry: { audience: "corporate" },
  },
  {
    slug: "outbound-training-college-students",
    number: "02",
    title: "Outbound Training Camps for College Students",
    shortTitle: "College outbound camps",
    descriptor: "Residential and non-residential college programmes",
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
    descriptor: "Age-appropriate school camps",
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
    descriptor: "Corporate team and leadership programmes",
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
    gallery: [photos.outboundHillGroup, photos.outboundRope, photos.campfire, photos.valley],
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
    descriptor: "BNI, Rotary Clubs and professional associations",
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
    gallery: [photos.outboundKayak, photos.roadsideGroup, photos.campfire, photos.aareHills],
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
    descriptor: "Life skills, student development and campus readiness",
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
    gallery: [photos.collegePodium, photos.collegeHall, photos.auditoriumWide, photos.auditoriumAudience],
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
    descriptor: "Emotional intelligence and self-awareness at work",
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
    gallery: [photos.corporateTable, photos.corporateBoardroomWide, photos.meetingPanorama],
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
    descriptor: "Hotels, resorts and hospitality teams",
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
    gallery: [photos.gsaTeam, photos.gsaActivity, photos.gsaCups, photos.gsaPartner],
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
    descriptor: "Employees, technicians, supervisors and operational teams",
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
    gallery: [photos.corporateFloor, photos.boardroom, photos.gsaCups, photos.gsaPartner],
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
    descriptor: "Negotiation, communication and conflict management",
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
    // Rebuilt 18 Dec 2026 from IKIGAI_Cash_Flow_Game_Landing_Page.docx (the client's detailed
    // page). The "not advice" and "no guarantee" answers come from the final brief.
    slug: "money-intelligence-cash-flow-game",
    number: "11",
    title: "Game-Based Learning – Money Intelligence",
    shortTitle: "Money Intelligence: Cash Flow Game",
    descriptor: "Cash Flow Game and financial awareness",
    category: "game-based",
    promise: "One game. Six players. A new perspective on money.",
    intro:
      "The IKIGAI Cash Flow Game is an engaging, hands-on board game that challenges participants to rethink money, income, expenses, assets, liabilities and financial choices.",
    overview: {
      heading: ["A financial learning experience", "for teams"],
      paragraphs: [
        "Through a practical game-based experience, players make financial decisions, explore opportunities and experience how choices can influence their financial position. The game creates an interactive setting to discuss money habits, investment thinking, passive income and the idea of working towards financial freedom.",
        "It is a learning experience for people who want to become more aware of how they think about and manage money, whether they are students, employees, entrepreneurs or members of business and service organisations.",
      ],
    },
    audiences: [
      { title: "Senior school students", text: "An engaging way to introduce money concepts and encourage thoughtful conversations about financial choices." },
      { title: "College students", text: "Build financial awareness before entering the workforce and making independent financial decisions." },
      { title: "Employees", text: "Explore money mindset, cash flow, assets, liabilities and financial decision-making beyond the monthly salary." },
      { title: "Entrepreneurs and business owners", text: "Use the game as a conversation starter around cash flow, opportunities and financial choices." },
      { title: "BNI and business networking groups", text: "Bring members together for an interactive learning experience and shared discussion about money." },
      { title: "Rotary clubs and community groups", text: "Offer members an engaging group activity centred on financial awareness and learning." },
    ],
    outcomesLabel: { eyebrow: "What you will experience", heading: ["What players", "take away"] },
    outcomes: [
      "Understand cash flow and money mindset",
      "Differentiate assets from liabilities",
      "Explore investment and financial decision-making",
      "Discover the power of passive income",
      "Think beyond the monthly pay cheque towards financial freedom",
    ],
    outcomesNote:
      "The game is played in a group of exactly six participants. Participants are advised to play at least 10 times to gain the full benefit and deepen their understanding through repeated decisions and reflection.",
    stories: [
      {
        eyebrow: "Why play more than once?",
        heading: ["The learning value", "builds through repetition."],
        paragraphs: [
          "Playing at least 10 times is recommended to help participants become more familiar with the game, revisit their decisions and gain a fuller experience of its financial learning concepts.",
          "Each play gives participants another opportunity to think through choices and reflect on their approach.",
        ],
      },
      {
        eyebrow: "For organisations",
        heading: ["A learning experience", "for your people."],
        paragraphs: [
          "Companies can organise Cash Flow Game sessions for their employees as part of employee engagement, learning and development initiatives. Schools and colleges can also encourage their teaching and non-teaching staff to take part as a financial learning activity.",
          "The game is arranged for groups of six. Organisations that wish to involve more people can plan multiple groups or sessions, subject to scheduling.",
        ],
      },
    ],
    facts: [
      { label: "Players per game", value: "Exactly 6" },
      { label: "Recommended practice", value: "Play 10 or more times" },
      { label: "Larger groups", value: "Several groups of six, or separate sessions" },
      { label: "Where", value: "At IKIGAI, Kodambakkam, or your premises" },
    ],
    venues: [
      { title: "At IKIGAI, our training space", text: trainingSpaceAddress },
      { title: "At your organisation", text: "Companies, schools, colleges, business groups and clubs can enquire about arranging the game at their own premises." },
    ],
    faqs: [
      { q: "What is the IKIGAI Cash Flow Game?", a: "It is an engaging, hands-on financial learning board game that helps participants explore money mindset, cash flow, income, expenses, assets, liabilities, investment choices and passive income through gameplay." },
      { q: "How many people can play the game at a time?", a: "Each game is designed for exactly six players. The minimum and maximum number of participants for one game is six." },
      { q: "Can more than six people from our organisation participate?", a: "Yes. Larger groups can be accommodated by arranging multiple groups of six or planning separate sessions. Contact IKIGAI to discuss the number of participants and scheduling." },
      { q: "Who can play the Cash Flow Game?", a: "Senior school students, college students, employees, entrepreneurs, business owners and members of groups such as BNI, Rotary clubs and other business or community organisations." },
      { q: "Is the game suitable for students?", a: "Yes. Senior school and college students can use the game as an interactive introduction to financial concepts and money-related decision-making." },
      { q: "Is any prior financial knowledge required?", a: "No specialist financial knowledge is required. The game is intended to make financial concepts approachable through participation and discussion." },
      { q: "How many times should a person play the game?", a: "Participants are encouraged to play at least 10 times to gain the full benefit of the learning experience. Repeated play gives them opportunities to revisit decisions, notice different possibilities and deepen their understanding." },
      { q: "Can companies organise the game for their employees?", a: "Yes. Companies can arrange sessions for employees as part of employee engagement, learning and development initiatives. Each game is played by a group of six." },
      { q: "Can schools and colleges arrange the game for their staff?", a: "Yes. Schools and colleges can encourage their teaching and non-teaching staff to participate. They can plan groups of six and arrange multiple sessions if more staff members wish to play." },
      { q: "Can BNI members or Rotary clubs organise a session?", a: "Yes. BNI groups, Rotary clubs and other business or community groups can organise the game as an interactive financial learning experience for their members." },
      { q: "Where is the game conducted?", a: "At IKIGAI's training space in Kodambakkam, Chennai, or organisations can enquire about hosting it at their own premises." },
      { q: "Can I join individually?", a: "Yes, when public session dates are listed in Upcoming programmes." },
      { q: "Is it financial or investment advice?", a: "No. It is a learning experience, not personal investment advice." },
      { q: "Will the game guarantee financial success?", a: "No. It is an educational game that encourages financial awareness and reflection; it does not guarantee financial outcomes." },
      { q: "How can we arrange a session?", a: "Send an enquiry with the form on this page, or call Suresh Ramakrishnan on 95000 16622, to discuss your group size, venue and preferred schedule." },
    ],
    hero: photos.cashFlowTable,
    gallery: [photos.cashFlowFacilitator, photos.cashFlowMixed, photos.cashFlowBoard, photos.cashFlow],
    related: ["negotiation-skills-game", "outbound-training-business-groups", "on-campus-training-schools-colleges"],
    seo: {
      title: "Cash Flow Game: Financial Learning Game for Students and Corporates",
      description:
        "Experience IKIGAI's Cash Flow Game, a hands-on financial learning board game for groups of six. Ideal for students, employees, entrepreneurs, BNI and Rotary groups.",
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

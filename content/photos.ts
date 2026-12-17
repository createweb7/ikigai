// Every photo on the site. All are IKIGAI's own photos (assets/photos): colour graded and
// stripped of metadata. Some are frames taken from IKIGAI's own training videos.
// Sources are listed in docs/photo-inventory.md.
import type { Photo } from "./types";

import outboundGroupRock from "@/assets/photos/outbound-group-rock-ap-hills.jpg";
import theatreStage from "@/assets/photos/theatre-orientation-stage.jpg";
import campGroup from "@/assets/photos/camp-group-campus.jpg";
import boardroom from "@/assets/photos/corporate-boardroom-training.jpg";
import trekker from "@/assets/photos/outbound-trekker-hills.jpg";
import classroom from "@/assets/photos/classroom-workshop.jpg";
import selfie from "@/assets/photos/campus-group-selfie.jpg";
import lamp from "@/assets/photos/reflection-lamp.jpg";
import aareHills from "@/assets/photos/aare-hills-trek-rest.jpg";
import founder from "@/assets/photos/founder-suresh-classroom.jpg";
import cashFlow from "@/assets/photos/cash-flow-game-session.jpg";
import valley from "@/assets/photos/valley-view.jpg";
import meditation from "@/assets/photos/meditation-hall.jpg";
import campusHills from "@/assets/photos/campus-group-hills.jpg";
import auditoriumWide from "@/assets/photos/orientation-auditorium-wide.jpg";
import teaReflection from "@/assets/photos/campus-tea-reflection.jpg";
import roadsideGroup from "@/assets/photos/team-roadside-group.jpg";
import meetingPanorama from "@/assets/photos/corporate-meeting-panorama.jpg";
import auditoriumAudience from "@/assets/photos/auditorium-audience.jpg";
// Frames from IKIGAI's own training videos
import gsaCircle from "@/assets/photos/gsa-discussion-circle.jpg";
import gsaActivity from "@/assets/photos/gsa-team-activity.jpg";
import gsaCups from "@/assets/photos/gsa-cup-exercise.jpg";
import gsaPartner from "@/assets/photos/gsa-partner-exercise.jpg";
import eiSession from "@/assets/photos/ei-session-four-pillars.jpg";
import aareWaterfall from "@/assets/photos/aare-waterfall-pool.jpg";
import aareArchery from "@/assets/photos/aare-archery.jpg";
import aareKayaking from "@/assets/photos/aare-kayaking.jpg";
import campfire from "@/assets/photos/camp-campfire.jpg";
import trekPath from "@/assets/photos/trek-forest-path.jpg";
import trekStream from "@/assets/photos/trek-stream-crossing.jpg";
import collegeCircle from "@/assets/photos/college-camp-circle.jpg";
import collegeCircleWide from "@/assets/photos/college-camp-circle-wide.jpg";
import boardroomSession from "@/assets/photos/corporate-boardroom-session.jpg";
// Added 18 Dec 2026 from ~/Downloads/files (IKIGAI's own photos)
import cashFlowTable from "@/assets/photos/cash-flow-game-table.jpg";
import cashFlowFacilitator from "@/assets/photos/cash-flow-game-facilitator.jpg";
import cashFlowMixed from "@/assets/photos/cash-flow-game-mixed-group.jpg";
import cashFlowBoard from "@/assets/photos/cash-flow-game-board-play.jpg";
import corporateTable from "@/assets/photos/corporate-table-activity.jpg";
import corporateFloor from "@/assets/photos/corporate-floor-session.jpg";
import corporateBoardroomWide from "@/assets/photos/corporate-boardroom-wide.jpg";
import collegePodium from "@/assets/photos/college-talk-podium.jpg";
import collegeHall from "@/assets/photos/college-hall-students.jpg";
import gsaTeam from "@/assets/photos/gsa-team-group.jpg";
import outboundHillGroup from "@/assets/photos/outbound-group-hill.jpg";
import outboundKayak from "@/assets/photos/outbound-kayak-group.jpg";
import outboundRope from "@/assets/photos/outbound-rope-waterfall.jpg";

export const photos = {
  outboundGroupRock: {
    src: outboundGroupRock,
    alt: "A group of participants sitting together on a large boulder, looking out over the plains and hills of Andhra Pradesh",
    position: "62% 50%",
  },
  theatreStage: {
    src: theatreStage,
    alt: "A facilitator speaking to rows of students seated on a stage at an orientation programme, with more students in the audience",
    position: "50% 60%",
  },
  campGroup: {
    src: campGroup,
    alt: "Children and adults standing together for a group photo outside cottages at a hillside campus",
    position: "40% 55%",
  },
  boardroom: {
    src: boardroom,
    alt: "A trainer presenting to a corporate team seated around a boardroom table",
    position: "50% 30%",
  },
  trekker: {
    src: trekker,
    alt: "A participant with a walking stick standing on rocks, looking out at the hills",
    position: "55% 40%",
  },
  classroom: {
    src: classroom,
    alt: "Students in a classroom workshop, standing and talking in small groups",
    position: "45% 50%",
  },
  selfie: {
    src: selfie,
    alt: "A smiling group taking a selfie at a campus with cottages and a green hill behind",
    position: "50% 20%",
  },
  lamp: { src: lamp, alt: "A small brass lamp burning on a table", position: "50% 55%" },
  aareHills: {
    src: aareHills,
    alt: "Resting on a rock after a trek, with green hills and a peak in the distance near Aare Village",
    position: "50% 45%",
  },
  founder: {
    src: founder,
    alt: "Suresh Ramakrishnan teaching in front of a green chalkboard",
    position: "50% 35%",
  },
  cashFlow: {
    src: cashFlow,
    alt: "Seven participants around a table playing the Cash Flow board game, smiling and giving a thumbs up",
    position: "50% 60%",
  },
  valley: {
    src: valley,
    alt: "A man standing at a viewpoint, looking out over a misty green valley",
    position: "40% 50%",
  },
  meditation: {
    src: meditation,
    alt: "Participants sitting on mats in a quiet hall during a meditation session",
    position: "50% 60%",
  },
  campusHills: {
    src: campusHills,
    alt: "A group of adults standing together at a campus at the foot of a green hill",
    position: "50% 60%",
  },
  auditoriumWide: {
    src: auditoriumWide,
    alt: "Students in white coats lined up on an auditorium stage for an orientation programme",
    position: "50% 50%",
  },
  teaReflection: {
    src: teaReflection,
    alt: "A cup of tea on a ledge reflected in still water, with trees and a campus behind",
    position: "30% 50%",
  },
  roadsideGroup: {
    src: roadsideGroup,
    alt: "A group of men posing together beside a road during an outing",
    position: "50% 50%",
  },
  meetingPanorama: {
    src: meetingPanorama,
    alt: "A corporate team seated around a long table during a training session",
    position: "50% 50%",
  },
  auditoriumAudience: {
    src: auditoriumAudience,
    alt: "Students seated in an auditorium during a campus session",
    position: "50% 50%",
  },
  gsaCircle: {
    src: gsaCircle,
    alt: "A trainer standing in a circle of hotel staff in uniform, leading a discussion",
    position: "50% 40%",
  },
  gsaActivity: {
    src: gsaActivity,
    alt: "Hotel staff in uniform taking part in a group activity in a training hall",
    position: "50% 50%",
  },
  gsaCups: {
    src: gsaCups,
    alt: "Two lines of participants facing a row of paper cups on the floor during a team exercise",
    position: "50% 60%",
  },
  gsaPartner: {
    src: gsaPartner,
    alt: "Two participants holding hands and stepping together during a partner exercise",
    position: "50% 50%",
  },
  eiSession: {
    src: eiSession,
    alt: "Participants seated in a training hall facing a slide about the four pillars of emotional intelligence",
    position: "50% 40%",
  },
  aareWaterfall: {
    src: aareWaterfall,
    alt: "Campers in life jackets in the pool below a waterfall among rocks and trees",
    position: "50% 40%",
  },
  aareArchery: {
    src: aareArchery,
    alt: "A young man drawing a bow at an archery session beside a lake, with friends watching",
    position: "45% 50%",
  },
  aareKayaking: {
    src: aareKayaking,
    alt: "A kayak on a calm lake at the camp, with trees along the far bank",
    position: "50% 50%",
  },
  campfire: {
    src: campfire,
    alt: "A campfire burning at night with campers sitting around it",
    position: "50% 55%",
  },
  trekPath: {
    src: trekPath,
    alt: "A line of trekkers walking along a muddy forest path between green trees",
    position: "50% 50%",
  },
  trekStream: {
    src: trekStream,
    alt: "Children and adults wading across a shallow stream during a trek",
    position: "50% 50%",
  },
  collegeCircle: {
    src: collegeCircle,
    alt: "College students seated in a large circle on the grass under a colourful canopy, raising their hands during an activity",
    position: "50% 50%",
  },
  collegeCircleWide: {
    src: collegeCircleWide,
    alt: "Facilitators standing in the middle of a large circle of college students at an outdoor camp",
    position: "50% 50%",
  },
  boardroomSession: {
    src: boardroomSession,
    alt: "Employees seated around a boardroom table listening to a trainer during a corporate session",
    position: "50% 50%",
  },
  cashFlowTable: {
    src: cashFlowTable,
    alt: "Six players seated around the Cash Flow board game, cards and play money spread across the table",
    position: "50% 50%",
  },
  cashFlowFacilitator: {
    src: cashFlowFacilitator,
    alt: "A facilitator standing at the head of the table, explaining the Cash Flow Game to the players",
    position: "50% 40%",
  },
  cashFlowMixed: {
    src: cashFlowMixed,
    alt: "Students and adults playing the Cash Flow Game together at one table",
    position: "50% 55%",
  },
  cashFlowBoard: {
    src: cashFlowBoard,
    alt: "Players leaning in over the Cash Flow board, one reaching across with a card",
    position: "50% 55%",
  },
  corporateTable: {
    src: corporateTable,
    alt: "Employees working together on a hands-on table activity during a corporate training session",
    position: "50% 45%",
  },
  corporateFloor: {
    src: corporateFloor,
    alt: "A trainer speaking to a corporate group gathered in an open office space",
    position: "50% 45%",
  },
  corporateBoardroomWide: {
    src: corporateBoardroomWide,
    alt: "A corporate team seated around a long boardroom table, with the trainer at the far end beside the screen",
    position: "50% 50%",
  },
  collegePodium: {
    src: collegePodium,
    alt: "Suresh Ramakrishnan speaking at a podium during a programme at a women's college in Chennai",
    position: "60% 35%",
  },
  collegeHall: {
    src: collegeHall,
    alt: "College students seated in a hall facing the stage during an on-campus programme",
    position: "50% 50%",
  },
  gsaTeam: {
    src: gsaTeam,
    alt: "A hotel team in uniform posing together with thumbs up at the end of a Guest Service Associate training",
    position: "50% 55%",
  },
  outboundHillGroup: {
    src: outboundHillGroup,
    alt: "A large group standing together on a field at an outdoor camp, a wooded hill rising behind them",
    position: "50% 60%",
  },
  outboundKayak: {
    src: outboundKayak,
    alt: "A group selfie at an outdoor camp, participants holding kayak paddles beside the kayaks",
    position: "40% 55%",
  },
  outboundRope: {
    src: outboundRope,
    alt: "A participant climbing a rock face beside a waterfall with a rope, guided by an instructor",
    position: "45% 50%",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

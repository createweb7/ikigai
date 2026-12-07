// Every photo on the site. All are IKIGAI's own photos (assets/photos), colour
// graded and stripped of metadata. Source filenames are in docs/photo-inventory.md.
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
  lamp: {
    src: lamp,
    alt: "A small brass lamp burning on a table",
    position: "50% 55%",
  },
  aareHills: {
    src: aareHills,
    alt: "Resting on a rock after a trek, with green hills and a peak in the distance near Aare Village",
    position: "50% 45%",
  },
  founder: {
    src: founder,
    alt: "Suresh Ramakrishnan teaching in front of a green chalkboard",
    position: "50% 60%",
  },
  cashFlow: {
    src: cashFlow,
    alt: "Seven participants around a table playing the Cash Flow board game, smiling and giving a thumbs up",
    position: "50% 60%",
  },
} satisfies Record<string, Photo>;

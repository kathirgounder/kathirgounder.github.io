/* ============================================================
   projects.js — single source of truth for the portfolio.

   To add a project:  copy one block below, give it a new
   unique `id`, and fill in the fields. The card on the home
   page and its detail page are generated automatically.

   Fields:
     id        unique slug, used in the URL  (?id=burn-surge)
     title     shown on the card + as the page heading
     subtitle  one line under the title
     tag       small pill on the card (e.g. "WebGL")
     date      free text, shown on the detail page
     poster    (optional) a still image shown if needed
     cardVideo path to the looping preview used on the card
     links     { github, codepen, live } — omit any you don't have
     videos    [{ src, caption }]  shown on the detail page
     body      array of blocks. Each block is either:
                 { p: "a paragraph of text (HTML allowed)" }
                 { h: "a subheading" }
                 { video: "media/clip.mp4", caption: "a clip inside the write-up" }
                 { images: [{ src, label, shape }, …], caption: "pictures side by side, stacked on phones" }
                 { videos: [{ src, label, shape }, …], caption: "videos side by side; shape is width / height" }
   ============================================================ */

const PROJECTS = [
  {
    id: "wing-flight-maps",
    title: "Centimeter Flight Maps",
    subtitle: "Georgia Tech + Wing · GNSS, IMU and cameras in factor graphs",
    tag: "Drones / Splats",
    date: "Fall 2026",
    cardVideo: "media/hongkong-card.mp4",
    links: {
      github: "https://github.com/kathirgounder/flightmap",
      codepen: "",
      live: ""
    },
    videos: [
      { src: "media/swiss-tour.mp4", caption: "Farmland near Lausanne from one fixed-wing flight: 418 pictures, 16 million splats. Every frame is drawn from the map. Data: Skaloud, Cucci and Joseph Paul, EPFL 2021, CC BY 4.0." },
      { src: "media/swiss-targets.mp4", caption: "The same splat over the surveyed targets, with our miss at each: east / north / height. From an earlier single-flight solve (6.5 cm RMS); the two-flight map is at 3.9 cm." }
    ],
    body: [
      { p: "Raw satellite signals, an inertial sensor and pictures from a drone flight, solved into one 3D map placed on the Earth, with no survey markers on the ground. Built in Dr. Frank Dellaert's lab with flight data from <a href='https://wing.com' target='_blank' rel='noopener'>Wing</a>: 28 test flights in one map. Good to a few centimeters on public data, where the answer is known." },

      { h: "Counting wavelengths" },
      { p: "GPS ranging is good to about a meter. The radio wave under it is good to millimeters, once you know how many whole 19 cm waves sit between receiver and satellite. Solve for those counts as whole numbers and meters become centimeters." },

      { h: "Four factor graphs" },
      { p: "Everything is solved in <code>GTSAM</code>, one graph feeding the next:" },
      { p: "<strong>1. Positions.</strong> Satellite signals from the drone and a base station give the antenna's path and the whole-number counts.<br><strong>2. Camera poses.</strong> With that path held, the pictures and the inertial sensor give the camera's pose for every picture.<br><strong>3. Joint map.</strong> Several flights share landmarks and are solved together, along with each flight's camera clock error.<br><strong>4. Registration.</strong> Every other flight is fitted to the finished map, one at a time." },
      { p: "The splats are then trained on those poses. The poses stay fixed: they are never nudged to make a render look better." },

      { h: "Switzerland: surveyed targets" },
      { p: "Two EPFL flights over farmland near Lausanne, solved into one map, miss 38 surveyed targets by <strong>3.9 cm in 3D (RMS)</strong>. The solve never sees the targets. The dataset's authors got 3.6 cm on one flight with a two-frequency receiver; this uses one frequency. The flights are twelve days apart and in some fields the crops changed height by more than a meter, so flights are tied together only on ground that didn't change." },
      { video: "media/swiss-two-days.mp4", caption: "Both flights in one map: 580 pictures, 15.7 million splats. Each piece of ground is taught by one day only. Data: Skaloud, Cucci and Joseph Paul, EPFL 2021, CC BY 4.0." },

      { h: "Hong Kong: against RTK" },
      { p: "On three flights of the public MARS-LVIG dataset, over an airfield in Hong Kong, the antenna path differs from the drone's own real-time RTK by <strong>3.9 to 5.1 cm RMS</strong>." },
      { video: "media/hongkong-sparse.mp4", caption: "Sparse reconstruction of one flight: 91,918 landmarks, with the path through the 696 pictures in gold." },
      { videos: [
          { src: "media/hongkong-tour.mp4", label: "Tour of the splat: 5 million splats", shape: 1.778 },
          { src: "media/hongkong-replay.mp4", label: "The flight at 10x: the drone's picture, then the map from the same pose", shape: 2.388 }
        ],
        caption: "22 of the 652 pictures in the replay were kept out of training. Data: MARS-LVIG, CC BY-NC-SA; these videos carry the same license." },

      { h: "Limits" },
      { p: "Accuracy is measured on the public datasets; Wing's site has nothing surveyed to compare with. Ground that few pictures cover comes out thin. Everything runs after the flight, not during it." },

      { h: "Tech" },
      { p: "<code>GTSAM</code>, Python, <code>gsplat</code>, Brush, OpenCV. FlexGlue matches tie flights together and seed the splats. Open source as <a href='https://github.com/kathirgounder/flightmap' target='_blank' rel='noopener'>flightmap</a>, with a Swiss flight bundled that runs in half a minute. Wing's data is not included." }
    ]
  },

  {
    id: "reconstructions",
    title: "3D Reconstructions",
    subtitle: "GTSFM — Thanjavur · Sacré-Cœur · Brussels",
    tag: "3D / SfM",
    date: "2025",
    cardVideo: "media/thanjavur-card.mp4",
    cluster: true,   // render the videos as an overlapping, simultaneously-playing cluster
    links: {
      github: "https://github.com/borglab/gtsfm",
      codepen: "",
      live: ""
    },
    videos: [
      { src: "media/thanjavur.mp4",    card: "media/thanjavur-card.mp4",    label: "Thanjavur",          caption: "Brihadeeswarar (Thanjavur) temple — dense reconstruction fly-through." },
      { src: "media/sacrecoeur.mp4",   card: "media/sacrecoeur-card.mp4",   label: "Sacré-Cœur",         caption: "Sacré-Cœur basilica, Paris." },
      { src: "media/brussels.mp4",     card: "media/brussels-card.mp4",     label: "Brussels",           caption: "Grand-Place, Brussels." },
      { src: "media/palace.mp4",       card: "media/palace-card.mp4",       label: "Palace of Fine Arts", caption: "Palace of Fine Arts, San Francisco." },
      { src: "media/templesplat.mp4",  card: "media/templesplat-card.mp4",  label: "Gaussian Splat", splat: true, caption: "Gaussian splat of the Thanjavur temple." }
    ],
    body: [
      { p: "A set of end-to-end 3D reconstructions built with <a href='https://github.com/borglab/gtsfm' target='_blank' rel='noopener'>GTSFM</a> (Georgia Tech Structure-from-Motion) — camera poses and point clouds recovered from photographs, with bundle adjustment and pose-graph optimization running on <code>GTSAM</code>'s factor-graph backend" },
      { h: "Scenes" },
      { p: "<strong>Thanjavur</strong> — the Brihadeeswarar temple in Tamil Nadu. <strong>Sacré-Cœur</strong> — a classic photo-tourism scene in Paris. <strong>Brussels</strong> — the Grand-Place." },
      { h: "Pipeline" },
      { p: "Front-end correspondences feed global pose estimation and bundle adjustment built on <code>GTSAM</code> factor graphs. Add detail on the matcher, densification, and any meshing step. Drop in more scenes via the <code>videos</code> array in <code>projects.js</code>." },
      { h: "Tech" },
      { p: "<code>GTSFM</code>, <code>GTSAM</code>, Python, point-cloud tooling." }
    ]
  },

  {
    id: "liquid-maps",
    title: "Liquid Maps",
    subtitle: "WebGL Liquid Sim + Map Discovery Effect",
    tag: "WebGL",
    date: "2025",
    cardVideo: "media/liquid-card.mp4",
    links: {
      github: "",
      codepen: "https://codepen.io/Kathirvel-Gounder/pen/pvjNQOR",
      live: ""
    },
    videos: [
      { src: "media/liquid.mp4", caption: "Liquid simulation revealing the map underneath." }
    ],
    body: [
      { p: "A liquid-simulation reveal effect layered over a map." },
      { h: "What we built" },
      { p: " I was inspired by the noir movie Chinatown, the California Water Wars, and all the cool map based storytelling I had been exposed to at ESRI. I came up with this idea of the User uncovering a map at the bottom of the ocean while diving, it's essentially a Navier Stokes Fluid Simulation running over an image where the image pixel colors are treated as dye in the liquid."},
      { h: "Tech" },
      { p: "JS, WebGL" }
    ]
  },

  {
    id: "burn-surge",
    title: "Burn Surge Ops",
    subtitle: "Surge planning for burn mass-casualty events · GIS + WebGL",
    tag: "GIS / WebGL",
    date: "2025 · Esri Weekend of Innovation",
    cardVideo: "media/finalBurnSurgeOperations.mp4",
    links: {
      github: "https://github.com/kathirgounder/BurnSurgeOperations",
      codepen: "",
      live: ""
    },
    videos: [
      { src: "media/finalBurnSurgeOperations.mp4", caption: "Final render of the Burn Surge operations layer." }
    ],
    body: [
      { p: "Burn injuries are the most painful and heinous injuries we can receive, and unfortunately they usually happen in large amounts all at once. Burn units are extremely expensive to staff and operate — there's usually only one or two for the whole state, and nationwide there are only about <strong>300 burn surgeons and 300 burn nurses</strong>. An enormous amount of specialized infrastructure and staff is needed just to stabilize a single burn patient." },
      { p: "So burn units have to plan with and train regional hospitals to be able to ramp up during a massive burn-casualty event — building enough capacity to support a burn patient for the first 24 hours, so the burn unit can focus on the most severe patients, stabilize them, and fly them out to the nearest open burn center. Training with regional hospitals is extremely expensive: burn-unit staff are highly paid pros, you bring medical staff in on their off days paying overtime, and you pay for infrastructure and supplies that have expiry dates and will probably never be used." },
      { p: "It truly is a hard resource-allocation problem, and burn units currently take a very naive approach — just going down an arbitrary list of thousands of hospitals running very general drills. It's ineffective and inefficient. We brought GIS into the mix, focusing on Southern California (Orange, Los Angeles, Riverside, and San Bernardino counties), to incorporate geographic and historical knowledge and turn that scarce training time into specific, high-impact directives." },
      { p: "LA County is also pioneering the <strong>Burn Resource Center Program</strong>, where non-specialized hospitals contract with the county for extra funding, training, tools, and equipment — in exchange for maintaining the ability to staff a burn patient for 72 hours by keeping up continuing education, accreditation, and audits. Burn Surge Ops is built to support exactly this kind of planning and accreditation work." },

      { h: "What it does" },
      { p: "Users pick from prebuilt mass-casualty scenarios, choose which hospitals to include in the routing analysis (to simulate hospitals being unavailable due to disaster or evacuation), and run a routing analysis driven by a custom cost function. It matches and scores patient&rarr;hospital routes on drive time plus attributes like total burn surface area, hospital capability, pediatric capability, bed-count score, and patient criticality — then surfaces the <strong>top three hospital assignments</strong> with their scores." },
      { p: "You can toggle drive-time service areas from the incident, and a layer of general (non-burn-ready) hospitals, to spot facilities that are good candidates to convert into Burn Resource Centers. An LLM-backed report generator then produces an action plan with concrete directives — for example, a hospital that has faced evacuations in the past should rehearse a route to a farther-away center in case of an unexpected evacuation order. The point is to make split-second, multi-factor decisions ahead of time, and to drive monthly drills and outreach." },

      { h: "How we built it" },
      { p: "The map and analysis run on the <strong>ArcGIS Maps SDK for JavaScript</strong>, including a <strong>custom WebGL layer view</strong> (the animation on the card) for the incident and route visualization, plus service-area analysis using Network Analyst methods and Service Area rings — the same GIS tooling found in ArcGIS Pro. A <strong>FastAPI</strong> backend wires up the LLM report generator." },

      { h: "What I'm proud of & what's next" },
      { p: "The part we're proudest of is the custom weighting in the scoring system and how it shifts routes between adult and pediatric scenarios. Next, we want to work with professionals in the burn-response community to refine those weights, and get these maps into the hands of Southern California EMS to aid evacuation transfers and accreditation upskilling — especially after the devastating 2025 fires." },

      { h: "Tech" },
      { p: "<code>ArcGIS Maps SDK for JavaScript</code>, custom <code>WebGL</code> layer views, Network Analyst / Service Area analysis, <code>FastAPI</code>, and an LLM report generator." },

      { h: "Team" },
      { p: "Built at <strong>Esri's Weekend of Innovation 2025</strong> with Angelica Cardenas, Albert Wang, Alex Kim, and Grace Payne." }
    ]
  }
];

/* ============================================================
   Photography — drop image files in media/photos/ and add a
   row to a collage. Each collage is one list of about 13; the
   "Next" button above the photos steps through them. To start
   a new collage, add another [ … ] list.
   ============================================================ */
// Order is tuned so similar / same-scene shots aren't placed next to each other.
const COLLAGES = [
  [
    { src: "media/photos/photo-23.jpg", caption: "" },  // Mel on the footbridge, Salem, Oregon
    { src: "media/photos/photo-1.jpg",  caption: "" },  // foggy field
    { src: "media/photos/photo-8.jpg",  caption: "" },  // Cathedral Peak
    { src: "media/photos/photo-9.jpg",  caption: "" },  // harbor boats
    { src: "media/photos/photo-5.jpg",  caption: "" },  // hikers on trail
    { src: "media/photos/photo-4.jpg",  caption: "" },  // Point Reyes lighthouse
    { src: "media/photos/photo-13.jpg", caption: "" },  // Banner Peak (vintage)
    { src: "media/photos/photo-2.jpg",  caption: "" },  // sunset silhouette
    { src: "media/photos/photo-6.jpg",  caption: "" },  // boulder portrait (smoky Sierra)
    { src: "media/photos/photo-10.jpg", caption: "" },  // Crater Lake
    { src: "media/photos/photo-11.jpg", caption: "" },  // redwoods
    { src: "media/photos/photo-12.jpg", caption: "" },  // snowy range (vintage)
    { src: "media/photos/photo-3.jpg",  caption: "" }   // swimmers / alpine lake
  ],
  [
    { src: "media/photos/photo-14.jpg", caption: "" },  // pink cloud over the range
    { src: "media/photos/photo-15.jpg", caption: "" },  // wooden schoolhouse
    { src: "media/photos/photo-16.jpg", caption: "" },  // foggy forest trail
    { src: "media/photos/photo-17.jpg", caption: "" },  // blue camper van
    { src: "media/photos/photo-18.jpg", caption: "" },  // Half Dome
    { src: "media/photos/photo-19.jpg", caption: "" },  // paddle steamer
    { src: "media/photos/photo-20.jpg", caption: "" },  // desert road, sun flare (vintage)
    { src: "media/photos/photo-21.jpg", caption: "" },  // granite slopes
    { src: "media/photos/photo-22.jpg", caption: "" },  // bench view, Mt Jefferson
    { src: "media/photos/photo-7.jpg",  caption: "" },  // hazy lake (smoky Sierra)
    { src: "media/photos/photo-24.jpg", caption: "" },  // valley (vintage)
    { src: "media/photos/photo-25.jpg", caption: "" },  // riders above the clouds
    { src: "media/photos/photo-26.jpg", caption: "" }   // domes at dusk
  ],
  [
    { src: "media/photos/photo-27.jpg", caption: "" },  // ice plant on a coastal bluff (film)
    { src: "media/photos/photo-28.jpg", caption: "" },  // driftwood posts, golden sunset (film)
    { src: "media/photos/photo-29.jpg", caption: "" },  // driftwood posts under storm clouds (film)
    { src: "media/photos/photo-30.jpg", caption: "" },  // log on the beach, grey sky (film)
    { src: "media/photos/photo-31.jpg", caption: "" }   // driftwood stump at sunset (film)
  ]
];

/* Expose for both pages (loaded as a plain script, file:// friendly). */
window.PROJECTS = PROJECTS;
window.COLLAGES = COLLAGES;

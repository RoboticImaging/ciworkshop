/* ================================================================
   content.js  —  NSW COMPUTATIONAL IMAGING WORKSHOP
   ================================================================
   This is the ONLY file you need to edit for text and content
   changes. No HTML or CSS knowledge required.

   STRUCTURE
   ─────────
   SITE.meta          page title, description, URL
   SITE.nav           top-bar navigation links
   SITE.hero          headline, lede, info card, badge
   SITE.news          section 01 — News (photo + text items)
   SITE.about         section 02 — About
   SITE.topics        section 03 — Topics list
   SITE.timeline      section 04 — Key dates
   SITE.programme     section 05 — Programme items
   SITE.speakers      section 06 — Speakers (placeholder text)
   SITE.committee     section 07 — People cards
   SITE.footer        footer columns and colophon

   FORMATTING NOTES
   ────────────────
   • Use <em>text</em> inside strings to render italic cyan accents.
   • Use <a href="…">text</a> for links.
   • Use <br> for a line break inside a field.
   • HTML entities: &amp; = &,  &nbsp; = non-breaking space.
   • To comment out a nav link, set  enabled: false.
   • To comment out a committee member's IEEE badge, set  ieee: null.
   • To add a committee member's headshot, set  photo: 'people/name.jpg'
     (or any image path/URL). Leave  photo: null  to show no image.
     Square images work best (they're cropped to a circle).
   • To add a banner image to the hero section, set  hero.banner
     to an image path or URL (e.g. 'banner.jpg'). A dark overlay is
     applied automatically so the title text stays readable. Leave
     banner: null  for the current generative background only.
     Wide images (1600px+) work best — it's cropped to cover the
     hero area at any screen size.
   • Timeline: set  now: true  on the currently-active item.
   • News: add an entry to  SITE.news.items  (newest first). Set
     photo: 'news/your-image.jpg'  (or a full URL), or  photo: null
     to show no image for that item.
================================================================ */

const SITE = {

  /* ─────────────────────────────────────────────────────────────
     META
  ───────────────────────────────────────────────────────────── */
  meta: {
    title: 'Australian Computational Imaging Workshop — 15-16 February 2027',
    description: 'The inaugural 2-day Australian Computational Imaging Workshop. A regional forum for researchers, engineers and students working at the intersection of optics, sensing and computation. Greater Sydney, 15-16 February 2027.',
    ogTitle: 'Australian Computational Imaging Workshop',
    ogDesc: 'Inaugural regional forum for computational imaging research in Australia. Free to attend. 15-16 February 2027.',
    url: 'https://ciworkshop.au',
  },

  /* ─────────────────────────────────────────────────────────────
     TOP-BAR NAVIGATION
     Set enabled: false to hide a link without deleting it.
  ───────────────────────────────────────────────────────────── */
  nav: {
    mark: '<img src="aperture_icon.svg" alt="Australian Computational Imaging Workshop logo" class="nav-logo"> Australian Computational Imaging Workshop',
    links: [
      { label: 'News', href: '#news', enabled: true },
      { label: 'About', href: '#about', enabled: true },
      { label: 'Programme', href: '#programme', enabled: true },
      { label: 'Topics', href: '#topics', enabled: true },
      { label: 'Committee', href: '#committee', enabled: true },
      { label: 'Sponsors', href: '#sponsors', enabled: true },
      { label: 'Submit', href: 'calls.html', enabled: true },
      { label: 'Register', href: 'https://luma.com/0j1j58am', enabled: true },
      { label: 'Get involved', href: '#involved', enabled: false },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     HERO
  ───────────────────────────────────────────────────────────── */
  hero: {
    /* Small logo shown above the eyebrow line. Leave  logo: null  to hide. */
    // logo: 'aperture_icon.svg',

    eyebrow: 'Inaugural edition',
    title: 'An Australian forum for <em>computational imaging</em>.',
    lede: 'A two-day event for the people designing optics, sensors and algorithms to come together in Sydney. Talking inverse problems, Fourier methods, novel sensor... and their applications.',

    /* Banner image behind the hero section, with a dark overlay
       applied automatically (see style.css .has-banner). */
    banner: 'CameraPrototypeWithAlignmentLaser.jpg',

    /* info card (right side) */
    card: [
      { label: 'Date', value: '15-16 February 2027' },
      { label: 'Where', value: 'Westmead Innovation Quarter, Sydney' },
      { label: 'Format', value: 'Talks, posters, breakout-workshops, networking, and community council' },
      { label: 'Price', value: 'Free, but places are limited: please register only if you plan to attend' }
    ],
   badge: {
      label: 'Sign up for our mailing list',
      href: 'https://ciworkshop.eo.page/',
   },
   register: {
      label: 'Register',
      href: 'https://luma.com/0j1j58am',
   },
    //badge: {
    //  label: 'Sign up for our mailing list',
    //  href: 'https://ciworkshop.eo.page/',
    //},
     
    // submit: { label: 'Submit a poster or workshop →', href: 'calls.html' },
  },  /* ─────────────────────────────────────────────────────────────
     SECTION 01 — NEWS
     Each item: date / heading / text / photo.
     Leave  photo: null  to show no image for that item.
     Newest item should go first in the array.
  ───────────────────────────────────────────────────────────── */
  news: {
    num: '01',
    label: 'News',
    title: 'From the community.',

    items: [
      {
        date: '20 July 2026',
        heading: 'Our first community social',
        text: 'On 20 July 2026 we held our first Australian Computational Imaging community social, bringing together researchers, students and industry folk from across the country for an evening of conversation ahead of next year\'s workshop.',
        photo: 'news/social-2026-07-20.jpg',
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     SECTION 02 — ABOUT
  ───────────────────────────────────────────────────────────── */
  about: {
    num: '02',
    label: 'About',
    title: 'Computational imaging deserves <em>a room of its own</em>.',

    /* First paragraph uses the larger "lead" style. */
    paragraphs: [
      {
        lead: true,
        text: 'Computational imaging is the co-design of optics, sensors, mathematics and computing to extract information from light beyond what traditional cameras afford. The field underpins advances in  medical imaging, astronomy, space, microscopy, and robotics.'
      },
      {
        text: 'Australian optics and photonics research is thriving. But optical engineering and computational imaging does not receive the same institutional recognition or structured teaching as in the US or Europe. The result is a structural gap: people working on imaging systems across research and industry share few community touchpoints. This workshop is a deliberate attempt to put everyone in the community into one room.'
      },
      {
        text: 'A direct precedent is <a href="https://bracewell.science" target="_blank" rel="noopener">Bracewell@70</a> (Macquarie, 2025), which marked seventy years since Ron Bracewell\'s foundational contributions to Fourier methods in imaging. It drew attendees from astronomy, medical imaging, robotics, microscopy, signal processing and optics, demonstrating clear appetite for focused cross-disciplinary events.',
      },
    ],
  },
  /* ─────────────────────────────────────────────────────────────
     SECTION 02 — TOPICS
  ───────────────────────────────────────────────────────────── */
  topics: {
    num: '03',
    label: 'Topics',
    title: 'What we\'ll cover.',

    /* Roman numerals are generated automatically — just list the names. */
    items: [
      'Inverse problems &amp; image reconstruction',
      'Diffractive &amp; Fourier optics',
      'Neuromorphic &amp; event-based sensing',
      'Biomedical &amp; astronomical imaging',
      'Translational research &amp; industry impact',
      'Community input - Tell us what\'s important',
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     SECTION 03 — TIMELINE
     now: true  →  highlighted row (current period)
  ───────────────────────────────────────────────────────────── */
  timeline: {
    num: '04',
    label: 'Timeline',
    title: 'Key dates.',

    items: [
      { when: 'November 2026', what: 'Call for poster abstracts opens', now: false },
      { when: 'December 2026', what: 'Speaker programme confirmed and published', now: false },
      { when: '10 January 2027, 11:59pm AEDT', what: 'Poster submission deadline', now: false },
      { when: '15-16 Feb 2027', what: '<strong>Event held</strong> — Greater Sydney', now: false },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     SECTION 04 — PROGRAMME
  ───────────────────────────────────────────────────────────── */
  programme: {
    num: '05',
    label: 'Programme',
    title: 'A two-day event, built for <em>depth and exchange</em>.',

    items: [
      {
        label: 'Invited talks',
        heading: 'Plenary talks from <em>Australian leaders</em> in the field',
        text: 'A curated set of invited talks covering the breadth of computational imaging — from optical hardware to reconstruction algorithms to translational impact.',
      },
      {
        label: 'Breakout-workshops',
        heading: 'Topic-focused <em>technical workshops</em>',
        // action: { label: 'Submit a workshop proposal →', href: 'calls.html#workshops' },
        text: 'Smaller breakout sessions on diffractive optics, neuromorphic sensing, imaging system modelling - we don\'t know yet what, as this will be community-driven. Suggest topics and lead the community discussion.',
      },
      {
        label: 'Posters',
        heading: 'Student &amp; early-career <em>poster session</em>',
        // action: { label: 'Submit a poster abstract →', href: 'calls.html#posters' },
        text: 'Several dedicated poster sessions will be held throughout the event - and only several posters will be presented at a time. Your research will get maximal attention, and you will have the opportunity to engage with others.',
      },
      {
        label: 'Panel discussion',
        heading: 'Closing panel: <em>emerging directions</em>',
        text: 'An open discussion on where the field, and the Australian community, should head next.',
      },
      {
        label: 'Council',
        heading: 'Inaugural Australian Computational Imaging <em>Community Council</em>',
        text: 'A structured meeting to set community priorities, long-term direction, and pathways to translational impact. The council established here will take responsibility for governance of subsequent editions.',
      },
      {
        label: 'Social',
        heading: 'Informal evening <em>at a nearby venue</em>',
        text: 'Continued conversation, less formal. Details closer to the event.',
      },
    ],
  },



/* ─────────────────────────────────────────────────────────────
   SECTION 05 — SPEAKERS
───────────────────────────────────────────────────────────── */
speakers: {
  num: '06',
  label: 'Speakers',
  title: 'Meet our <em>invited speakers</em>.',

  text: 'We are pleased to announce our confirmed invited speakers for the Australian Computational Imaging Workshop 2027. Additional speakers will be announced as confirmations are received.',

  people: [
    {
      name: 'Prof. Tat-Jun Chin',
      role: 'Professorial Chair of Sentient Satellites, Adelaide University',
      bio: 'Prof. Tat-Jun Chin researches computer vision, machine learning and optimisation, with applications in intelligent satellites and space robotics. His work has received several international awards, including recognition at CVPR, BMVC and ECCV.',
      ieee: null,
      photo: 'speakers/TJ_Chin.jpeg',
    },
    {
      name: 'Dr Eamonn Colley',
      role: 'Co-founder and Co-CEO, Vexev',
      bio: 'Dr Eamonn Colley is a co-founder of Vexev, an Australian medical technology company developing robotic ultrasound imaging systems. His work combines artificial intelligence, robotics and medical imaging for vascular assessment and monitoring.',
      ieee: null,
      photo: 'speakers/Eamonn_Colley.jpeg',
    },
    {
      name: 'Prof. Paul Hurley',
      role: 'Professor, Western Sydney University',
      bio: 'Prof. Paul Hurley works in mathematical signal processing, information theory and data science. His research includes applications in computational imaging and neuromorphic systems.',
      ieee: 'IEEE Senior Member',
      photo: 'speakers/Paul_Hurley.jpg',
    },
    {
       name: 'A/Prof. Arti Agrawal',
       role: 'Adjunct Associate Professor, University of Technology Sydney | Founder and CEO, Vividhata Pty Ltd',
       bio: 'A/Prof. Arti Agrawal works on virtual reality (VR) applications for immersive learning, interactive training and skill development. As Founder and CEO of Vividhata Pty Ltd, she explores the use of VR technologies to support inclusive learning experiences, communication and practical skills training. Her academic research also includes computational photonics and numerical modelling of optical devices.',
       ieee: 'IEEE Senior Member',
       photo: 'speakers/Arti_Agrawal.jpg',
    },
    {
      name: 'Prof. Ann Roberts',
      role: 'Professor of Physics, University of Melbourne',
      bio: 'Prof. Ann Roberts conducts research in meta-optics, nanophotonics and advanced optical imaging. Her work explores optical metasurfaces and nanoscale structures for imaging, sensing and light manipulation.',
      ieee: null,
      photo: 'speakers/Ann_Roberts.jpeg',
    },
    {
      name: 'Dr Steve Lee',
      role: 'Group Leader, Australian National University',
      bio: 'Dr Steve Lee leads research in optical imaging, biophysics and microfluidic technologies. His work focuses on developing imaging and measurement techniques to investigate cells and biological systems.',
      ieee: null,
      photo: 'speakers/Steve_Lee.jpg',
    },
  ],
},

  /* ─────────────────────────────────────────────────────────────
     SECTION 05 — SPEAKERS
  ───────────────────────────────────────────────────────────── */
  //speakers: {
  //  num: '06',
  //  label: 'Speakers',
  //  title: 'Invitations are <em>in flight</em>.',

  //  text: 'Speaker invitations are being extended to prominent Australian-based figures in computational imaging. Confirmed names will be listed here as responses come in. We expect to publish the full speaker programme in November 2026.',
    //
    // disclosure: {
    //   heading: 'Under invitation or expressed initial interest:',
    //   names:   'Prof. Arti Agrawal (UTS) · Prof. Peter Tuthill (USyd) · Prof. Maryanne Large (USyd) · Prof. Paul Hurley (WSU)',
    // },
    //
    // disclosure: null,

    /* Confirmed speakers — same photo + bio pattern as #committee, but
       rendered as a single-column list of horizontal rows instead of a
       grid. Add one entry per confirmed speaker and the section switches
       automatically from the "invitations in flight" placeholder above
       to this list. Leave the array empty (or delete it) to keep showing
       the placeholder text/disclosure instead. */
    /*
    people: [
      {
        name:  'Prof. Tat-Jun Chin',
        role:  'Professorial Chair of Sentient Satellites',
        bio:   'Prof. Tat-Jun Chin\'s research interests include neuromorphic sensing and optimisation for computer vision and machine learning with a focus on applying it to intelligent satellites and space robotics. He has over 150 publications on the subject and won multiple awards including: a CVPR award (2015), a BMVC award (2018), Best of ECCV (2018), three DST Awards (2015, 2017, 2021), an IAPR Award (2019), a RAL Best Paper Award (2021), and an ECCV Best Paper Award Finalist (2024).',
        ieee:  null,                       // or e.g. 'IEEE SPS Member'
        photo: 'speakers/TJ_Chin.jpeg',
      }, 
    ],*/
  //},
  /* ─────────────────────────────────────────────────────────────
     SECTION 06 — COMMITTEE
     ieee: null   →  no badge shown
     ieee: 'IEEE SPS Member'  →  badge shown
  ───────────────────────────────────────────────────────────── */
  committee: {
    num: '07',
    label: 'Committee',
    title: 'The organising team.',

    people: [
      {
        name: 'Dr. Donald Dansereau',
        role: 'Univ. of Sydney',
        bio: 'Computational imaging, robotic imaging and perception.',
        ieee: 'IEEE SPS Member',
        photo: 'people/DonaldDansereau.jpg',
      },
      {
        name: 'A/Prof. Benjamin Pope',
        role: 'Macquarie University',
        bio: 'Astronomical imaging, Fourier optics. Organiser of Bracewell@70.',
        ieee: null,
        photo: 'people/BenjaminPope.jpeg',
      },
      {
        name: 'Dr. Jennifer Wakulicz',
        role: 'Univ. of Sydney',
        bio: 'Perception, probabilistic modelling, information theory.',
        ieee: 'IEEE Member',
        photo: 'people/JenniferWakulicz.jpeg',
      },
      {
        name: 'Dr. James Gray',
        role: 'Univ. of Sydney',
        bio: 'Computational imaging, light field imaging, 3D reconstruction.',
        ieee: 'IEEE SPS Member',
        photo: 'people/JamesGray.jpeg',
      },
      {
        name: 'Dr. Nimrod Kruger',
        role: 'Western Sydney University',
        bio: 'Computational imaging, event-based sensing.',
        ieee: null,
        photo: 'people/NimrodKruger.jpeg',
      },
      {
        name: 'Cameron Jones',
        role: 'Australian National University',
        bio: 'Free-space optical communications, ground-based instrumentation and atmospheric turbulence.',
        ieee: null,
        photo: 'people/cjones.jpg',
      },
      {
        name: 'Jack Naylor',
        role: 'Univ. of Sydney',
        bio: 'Computational imaging, robotic imaging, scene representation and adaptive sensing',
        ieee: "IEEE Member",
        photo: 'people/JackNaylor.png',
      },
      {
        name: 'Dr. Sofia Ana McLeod',
        role: 'Adelaide University',
        bio: 'Vision-based spacecraft navigation, crater-based pose estimation and event-based sensing.',
        ieee: null,
        photo: 'people/SofiaMcLeod.jpeg',
      },
      {
        name: 'Sonain Jamil',
        role: 'University of Technology Sydney',
        bio: 'Image quality assessment, interactive 3D reconstruction, and computer vision.',
        ieee: 'IEEE SPS Member',
        photo: 'people/SJamil.jpg',
      },
      {
        name: 'Jialiang Shen',
        role: 'University of Technology Sydney',
        bio: '3D segmentation, 3D reconstruction, and computer vision.',
        ieee: null,
        photo: 'people/JialiangShen.jpg',
      },
    ],
  },
  /* ─────────────────────────────────────────────────────────────
     SECTION 08 — SPONSORS
  ───────────────────────────────────────────────────────────── */

  sponsors: {
    num: '08',
    label: 'Sponsors',
    title: 'Our sponsors.',
    text: 'We gratefully acknowledge the support of our workshop sponsors.',

    companies: [
      {
        name: 'Zabidou',
        logo: 'sponsors/ZabidouLogo.png',
        tagline: 'Ultra-vision for Industrial Robotics. Zabidou delivers automated, real-time & in-line QA that is fully integrable, and at industrial scale.',
        extra: 'We’re always on the hunt for great hires, so come and speak to our team or reach out!',
        url: 'https://www.zabidou.com/',
        website: 'zabidou.com',
      },
      {
        name: 'Vexev',
        logo: 'sponsors/VexevLight.png',
        tagline: 'Vexev is on a mission to improve lives by developing the next generation of vascular imaging solutions.',
        extra: null,
        url: 'https://vexev.com/',
        website: 'vexev.com',
        linkedin: 'https://www.linkedin.com/company/vexevvascular',
      },
      {
        name: 'Presien',
        logo: 'sponsors/PresienLogo.svg',
        tagline: 'Presien builds physical AI for intelligent vehicles, from egocentric activity recognition to whole-site awareness. Working on multimodal perception, VLMs or large-scale vision data? Come and talk to us.',
        extra: null,
        url: 'https://presien.com/',
        website: 'presien.com',
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     SECTION 07 — GET INVOLVED  (currently hidden)
     To enable this section, set  enabled: true  and uncomment
     the nav link above.
  ───────────────────────────────────────────────────────────── */
  involved: {
    enabled: false,
    num: '08',
    label: 'Get involved',
    title: 'Three ways to <em>take part</em>.',

    cards: [
      {
        heading: 'Present a poster',
        text: 'Open to PhD students and early-career researchers across Australia. Best contributions awarded. Call for abstracts opens late 2026.',
        action: { label: 'Register your interest →', href: 'mailto:posters@ciworkshop.au' },
      },
      {
        heading: 'Join the Community Council',
        text: 'Help shape what computational imaging looks like as a community in Australia. The Council convenes at the workshop and continues year-round.',
        action: { label: 'Add me to the list →', href: 'mailto:council@ciworkshop.au' },
      },
      {
        heading: 'Sponsor the event',
        text: 'External sponsorship enables venue upgrades, expanded participation, recording, and travel support for students. Sponsor briefings on request.',
        action: { label: 'Sponsor briefing →', href: 'mailto:sponsors@ciworkshop.au' },
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────
     FOOTER
  ───────────────────────────────────────────────────────────── */
  footer: {
    columns: [
      {
        heading: 'The Workshop',
        lines: [
          'A regional forum for computational imaging research across Australia.',
          '<a href="mailto:hello@ciworkshop.au">hello@ciworkshop.au</a>',
        ],
      },
      /* Sponsorship column — uncomment when needed:
      {
        heading: 'Sponsorship',
        lines: [
          'Sponsorship application submitted to the IEEE Signal Processing Society Member Driven Initiative programme, 2027 Cycle 2.',
          'Hosted in coordination with the NSW IEEE SPS Regional Chapter.',
        ],
      },
      */
      {
        heading: 'Elsewhere',
        lines: [
          '<a href="https://bracewell.science" target="_blank" rel="noopener">Bracewell@70</a>',
          /* '<a href="https://signalprocessingsociety.org" target="_blank" rel="noopener">IEEE SPS</a>', */
        ],
      },
    ],

    colophon: {
      left: '© 2026 Australia Computational Imaging Workshop · ciworkshop.au',
      right: 'Set in Inter &amp; Source Serif',
    },
  },

};

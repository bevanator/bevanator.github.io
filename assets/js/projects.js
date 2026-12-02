/* projects.js — Portfolio project data
   Categories: games | xrSim | tech
   videoId: YouTube video ID for thumbnail (maxresdefault)
   thumbnail: local fallback image (used in onerror)
   primaryUrl: null = no button rendered
*/

var PROJECTS = {

  /* ── Games ──────────────────────────────────────────────────── */
  games: [
    {
      slug: 'hull-busters',
      title: 'Hull Busters: Ship Wars',
      genre: 'Strategy',
      studio: 'Trifecta Studios',
      desc: 'Aim, fire and blast enemy ships apart in turn-based pirate battles.',
      thumbnail: 'assets/images/hull-busters.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.tsl.hullbusters',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'dragon-tale',
      title: 'Dragon Tale: RPG Survival',
      genre: 'RPG / Survival',
      studio: 'Trifecta Studios',
      desc: 'Hunt, grow and upgrade your baby dragon on a quest to rescue its mother.',
      thumbnail: 'assets/images/dragon-tale.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.tsl.dragontale',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'card-flip-3d',
      title: 'Card Flip 3D',
      genre: 'Hyper-Casual',
      studio: 'Trifecta Studios',
      desc: 'Flip cards, dodge obstacles, and build legendary landmarks — card by card.',
      thumbnail: 'assets/images/card-flip-3d.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.card.flip3D',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'break-factory',
      title: 'Break Factory',
      genre: 'Puzzle',
      studio: 'Trifecta Studios',
      desc: 'Smash shells and match the loot in a satisfying physics-driven puzzle game.',
      thumbnail: 'assets/images/break-factory.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.tsf.BreakFactory',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'topple-loop',
      title: 'Topple Loop',
      genre: 'Hyper-Casual',
      studio: 'Trifecta Studios',
      desc: 'Bring the tower down, then handle the avalanche. One tap, zero second chances.',
      thumbnail: 'assets/images/topple-loop.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.tsl.toppleLoop',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'dr-pet',
      title: 'Dr. Pet — My Pet Clinic',
      genre: 'Simulation',
      studio: 'Trifecta Studios',
      desc: 'Run your own pet clinic — hire staff, grow the business, and help every animal.',
      thumbnail: 'assets/images/dr-pet.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.tsl.mypetclinic',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'desert-fury',
      title: 'Desert Fury',
      genre: 'Idle / Simulation',
      studio: 'Trifecta Studios',
      desc: 'Drill, mine and dominate the desert. Build and grow your own mining empire.',
      thumbnail: 'assets/images/desert-fury.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.tsl.desertfury',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'slinky-run',
      title: 'Slinky Run',
      genre: 'Runner',
      studio: 'Trifecta Studios',
      desc: 'Endless runner where you play as a Slinky toy, stretching and coiling through obstacle courses.',
      thumbnail: 'assets/images/slinky-run.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.trifectastudios.slinkyrun',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'idle-basketball',
      title: 'Idle Basketball Tycoon',
      genre: 'Tycoon',
      studio: 'Trifecta Games',
      desc: 'Build the ultimate basketball empire from the ground up. Construct courts, upgrade facilities and manage every detail of your sports city.',
      thumbnail: 'assets/images/BasketballTycoon.png',
      primaryUrl: 'https://rimonakhter.itch.io/basketball-tycoon',
      primaryLabel: 'Play on itch.io'
    },
    {
      slug: 'mars-dozer',
      title: 'Mars Dozer',
      genre: 'Simulation',
      studio: 'Trifecta Games',
      desc: 'Pilot a heavy dozer across the Martian surface and build a colony.',
      thumbnail: 'assets/images/MarsDozer.png',
      primaryUrl: 'https://rimonakhter.itch.io/mars-dozer',
      primaryLabel: 'Play on itch.io'
    },
    {
      slug: 'idle-merchant',
      title: 'Idle Merchant',
      genre: 'Idle / RPG',
      studio: 'Trifecta Games',
      desc: 'Build your dream shop, serve customers, and defend it from waves of enemies.',
      thumbnail: 'assets/images/IdleMerchant.png',
      links: [
        { url: 'https://rimonakhter.itch.io/idle-merchant', label: 'Play on itch.io' },
        { url: 'https://apps.apple.com/us/app/idle-merchant-business-tycoon/id6767310479', label: 'App Store' }
      ]
    },
    {
      slug: 'rescue-cop',
      title: 'Rescue Cop',
      genre: 'Action',
      studio: 'Thunder Games',
      desc: 'Fast-paced mobile action game with modular UI systems and core gameplay.',
      thumbnail: 'assets/images/rescue-cop-icon.jpg',
      links: [
        {
          url: 'https://play.google.com/store/apps/details?id=studio.tg.rescue.cop',
          label: 'Play Store',
          type: 'googleplay'
        },
        {
          url: 'https://apps.apple.com/us/app/rescue-cop-shooting-game/id6471974307',
          label: 'App Store',
          type: 'ios'
        }
      ]
    },
    {
      slug: 'casino-venture',
      title: 'CasinoVenture',
      genre: 'Casino',
      studio: 'Technomagic',
      desc: 'Mobile casino game with multiple game modes and progression systems.',
      thumbnail: 'assets/images/casino-venture.webp',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.Technomagic.Casinoventure',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'diy-gift-card',
      title: 'DIY Gift Card',
      genre: 'Simulation',
      studio: 'Technomagic',
      desc: 'Mobile crafting game where players decorate custom gift cards and build a creative card shop.',
      thumbnail: 'assets/images/diy-gift-card-icon.png',
      primaryUrl: 'https://play.google.com/store/apps/details?id=com.Technomagic.DIYGIftCard',
      primaryLabel: 'Play Store'
    },
    {
      slug: 'diy-cakes',
      title: 'DIY Cakes',
      genre: 'Simulation',
      studio: 'Technomagic',
      desc: 'Cake shop simulation where players shape, frost, and decorate custom cakes for customers.',
      thumbnail: 'assets/images/diy-cakes-icon.jpg',
      links: [
        {
          url: 'https://play.google.com/store/apps/details?id=com.TechnoMagic.DIYCakes',
          label: 'Play Store',
          type: 'googleplay'
        },
        {
          url: 'https://apps.apple.com/gr/app/diy-cakes/id6451403329',
          label: 'App Store',
          type: 'ios'
        }
      ]
    },
    {
      slug: 'zombie-road',
      title: 'Zombie Road',
      genre: 'Action',
      studio: 'Thunder Games',
      desc: 'Idle shooting game where players defend against zombie hordes.',
      thumbnail: 'assets/images/zombie-road-icon.jpg',
      links: [
        {
          url: 'https://www.youtube.com/watch?v=LNwE9y4fPtw',
          label: 'Watch Video',
          type: 'youtube'
        },
        {
          url: 'https://apps.apple.com/us/app/zombie-road-rage-truck-idle/id6450460535',
          label: 'App Store',
          type: 'ios'
        }
      ]
    },
    {
      slug: 'save-the-base',
      title: 'Save The Base',
      genre: 'Tower Defense',
      studio: 'Thunder Games',
      desc: 'A tower defense style mobile game.',
      thumbnail: 'assets/images/SaveTheBase.png',
      primaryUrl: 'https://www.youtube.com/watch?v=ipW-ZkZx05o',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'money-farming',
      title: 'Money Farming',
      genre: 'Idle',
      studio: 'Thunder Games',
      desc: 'An idle farming game for iOS.',
      thumbnail: 'assets/images/MoneyFarming.png',
      primaryUrl: 'https://www.youtube.com/watch?v=5g33GMARgdE',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'mini-strike',
      title: 'Mini Strike',
      genre: 'Shooter',
      studio: 'Solo',
      desc: 'A top-down mini shooter built in Unity, playable in browser.',
      thumbnail: 'assets/images/mini-strike.jpg',
      primaryUrl: 'https://rimonakhter.itch.io/mini-strike',
      primaryLabel: 'Play on itch.io'
    },
    {
      slug: 'under-the-rooftop',
      title: 'Under The Rooftop',
      genre: 'PC / Steam',
      studio: 'Vinacts / Flarevis',
      desc: 'A PC/Steam game developed at Vinacts / Flarevis.',
      thumbnail: 'assets/images/under-the-rooftop.jpg',
      links: [
        {
          url: 'https://store.steampowered.com/app/4006130/Under_The_Rooftop/',
          label: 'Steam',
          type: 'steam'
        },
        {
          url: 'https://undertherooftop.com',
          label: 'Website',
          type: 'link'
        }
      ]
    }
  ],

  /* ── XR & Simulation ────────────────────────────────────────── */
  xrSim: [
    {
      slug: 'korea-lh-archviz',
      title: 'Korea LH Apartment ArchViz',
      genre: 'Architectural VR',
      studio: 'Vinacts',
      desc: 'Interactive VR walkthrough of a residential apartment complex for Korea Land and Housing Corporation (LH). Real-time rendering in VR.',
      videoId: 'b19efGg1mOI',
      thumbnail: 'https://img.youtube.com/vi/b19efGg1mOI/hqdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=b19efGg1mOI',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'beverage-viz',
      title: 'Beverage Product Visualizer',
      genre: 'Product Visualization',
      studio: 'Vinacts',
      desc: 'Real-time path-traced beverage product visualization app built in Unreal Engine. Cinematic quality rendering for product showcase and marketing.',
      videoId: 'j2M_cnL67vQ',
      thumbnail: 'https://img.youtube.com/vi/j2M_cnL67vQ/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=j2M_cnL67vQ',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'master-sab',
      title: 'Master Sab',
      genre: 'EdTech · 3D Simulation',
      studio: 'Freelance — RBD Software',
      desc: "Bangladesh's first 3D interactive science education platform. Built the core architecture, simulation framework and initial MVP serving 45,000+ students.",
      videoId: 'dO3UCShrYzs',
      thumbnail: 'https://img.youtube.com/vi/dO3UCShrYzs/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=dO3UCShrYzs',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'dicom-viz',
      title: 'DICOM Volumetric Visualizer',
      genre: 'Medical Visualization',
      studio: 'Personal Project',
      desc: 'Real-time 3D medical imaging viewer. Loads actual DICOM files and renders volumetric CT/MRI data using custom ray marching shaders.',
      videoId: 'GLei3Vx2SVE',
      thumbnail: 'https://img.youtube.com/vi/GLei3Vx2SVE/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/shorts/GLei3Vx2SVE',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'vr-hand-pose',
      title: 'VR Hand Pose Detection',
      genre: 'VR System',
      studio: 'Vinacts',
      desc: 'Custom hand pose recognition for Quest 2 using Unreal Engine 5.5.',
      videoId: 'rKTkIMw8hEw',
      thumbnail: 'https://img.youtube.com/vi/rKTkIMw8hEw/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=rKTkIMw8hEw',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'vr-painting',
      title: 'VR Painting App',
      genre: 'VR',
      studio: 'Solo',
      desc: 'A VR painting application built in Unreal Engine 5.3 with physics brush tools.',
      videoId: 'v4wqSd0LLTU',
      thumbnail: 'https://img.youtube.com/vi/v4wqSd0LLTU/hqdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=v4wqSd0LLTU',
      primaryLabel: 'Watch Video',
      githubUrl: 'https://github.com/bevanator/VRWidgetsUI'
    },
    {
      slug: 'ghost-buster-ar',
      title: 'Ghost Buster AR',
      genre: 'AR Game',
      studio: 'Solo',
      desc: 'AR game built with Unity and Vuforia, playable in browser via itch.io.',
      thumbnail: 'assets/images/ghost-buster-ar.png',
      primaryUrl: 'https://rimonakhter.itch.io/ghost-buster-ar',
      primaryLabel: 'Play on itch.io'
    }
  ],

  /* ── Tech ───────────────────────────────────────────────────── */
  tech: [
    {
      slug: 'dragon-banking',
      title: 'Spine & Tail Banking',
      genre: 'Animation Rigging',
      studio: 'Dragon Tale',
      desc: 'Procedural spine and tail banking for a quadruped. The body bends into turns instead of pivoting as one rigid block.',
      thumbnail: 'assets/videos/dragon-banking-on.jpg',
      links: [
        { url: 'assets/videos/dragon-banking-on.mp4', label: 'Watch Clip', type: 'link' },
        { url: 'https://play.google.com/store/apps/details?id=com.tsl.dragontale', label: 'Play Store' }
      ]
    },
    {
      slug: 'dragon-grass',
      title: 'Interactable Grass',
      genre: 'Gameplay',
      studio: 'Dragon Tale',
      desc: 'Grass reacts to the dragon, bending away as it moves through.',
      thumbnail: 'assets/videos/dragon-grass.jpg',
      links: [
        { url: 'assets/videos/dragon-grass.mp4', label: 'Watch Clip', type: 'link' },
        { url: 'https://play.google.com/store/apps/details?id=com.tsl.dragontale', label: 'Play Store' }
      ]
    },
    {
      slug: 'topple-voxel-viewer',
      title: 'Voxel Model Viewer',
      genre: 'Editor Tool',
      studio: 'Topple Loop',
      desc: 'Custom editor window to inspect voxel models and recolor whole color zones from the palette.',
      thumbnail: 'assets/videos/topple-voxel-viewer.jpg',
      links: [
        { url: 'assets/videos/topple-voxel-viewer.mp4', label: 'Watch Clip', type: 'link' },
        { url: 'https://play.google.com/store/apps/details?id=com.tsl.toppleLoop', label: 'Play Store' }
      ]
    },
    {
      slug: 'topple-vehicle-grid',
      title: 'Vehicle Grid Editor',
      genre: 'Level Editor',
      studio: 'Topple Loop',
      desc: 'Custom inspector to build vehicle layouts: drag-to-swap slots, set colors and capacity, validated live.',
      thumbnail: 'assets/videos/topple-vehicle-grid.jpg',
      links: [
        { url: 'assets/videos/topple-vehicle-grid.mp4', label: 'Watch Clip', type: 'link' },
        { url: 'https://play.google.com/store/apps/details?id=com.tsl.toppleLoop', label: 'Play Store' }
      ]
    },
    {
      slug: 'topple-platform-paint',
      title: 'Platform Paint Tool',
      genre: 'Level Editor',
      studio: 'Topple Loop',
      desc: 'Scene-view painter for the dual-grid platform. Paint and erase cells while the slab re-meshes live.',
      thumbnail: 'assets/videos/topple-platform-paint.jpg',
      links: [
        { url: 'assets/videos/topple-platform-paint.mp4', label: 'Watch Clip', type: 'link' },
        { url: 'https://play.google.com/store/apps/details?id=com.tsl.toppleLoop', label: 'Play Store' }
      ]
    },
    {
      slug: 'desert-cash-stack',
      title: 'Cash Stack Grid',
      genre: 'Editor Tool',
      studio: 'Desert Fury',
      desc: 'Custom editor tool for cash stacks. The pile re-forms live as columns, spacing, depth and capacity change.',
      thumbnail: 'assets/videos/desert-cash-stack.jpg',
      links: [
        { url: 'assets/videos/desert-cash-stack.mp4', label: 'Watch Clip', type: 'link' },
        { url: 'https://play.google.com/store/apps/details?id=com.tsl.desertfury', label: 'Play Store' }
      ]
    },
    {
      slug: 'modular-ui',
      title: 'Modular UI System',
      genre: 'UI System',
      studio: 'Personal',
      desc: 'A fully modular reusable UI system for mobile games built in Unity.',
      videoId: 'N3uNhGEdWOs',
      thumbnail: 'https://img.youtube.com/vi/N3uNhGEdWOs/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=N3uNhGEdWOs',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'free-flow-combat',
      title: 'Free-Flow Combat',
      genre: 'Combat',
      studio: 'Personal',
      desc: 'Batman Arkham-inspired free-flow combat system with combo detection.',
      videoId: '5FiEl3g-rjw',
      thumbnail: 'https://img.youtube.com/vi/5FiEl3g-rjw/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=5FiEl3g-rjw',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'procedural-mesh',
      title: 'Procedural Mesh Generation',
      genre: 'System',
      studio: 'Personal',
      desc: 'Runtime procedural mesh generation system in Unity.',
      videoId: 'oIqJPkl8BtM',
      thumbnail: 'https://img.youtube.com/vi/oIqJPkl8BtM/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=oIqJPkl8BtM',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'hack-slash',
      title: 'Hack & Slash Combo',
      genre: 'Combat',
      studio: 'Personal',
      desc: 'Combo system with chained attacks and hit reactions.',
      videoId: '7c_6zkTFq64',
      thumbnail: 'https://img.youtube.com/vi/7c_6zkTFq64/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=7c_6zkTFq64',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'inventory-system',
      title: 'Inventory & Loadout',
      genre: 'System',
      studio: 'Personal',
      desc: 'Flexible inventory and weapon loadout system with drag-drop UI.',
      videoId: '_OFg4dGsVec',
      thumbnail: 'https://img.youtube.com/vi/_OFg4dGsVec/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=_OFg4dGsVec',
      primaryLabel: 'Watch Video'
    },
    {
      slug: 'stencil-painting',
      title: 'Stencil Painting on Mesh',
      genre: 'Rendering',
      studio: 'Personal',
      desc: 'Real-time stencil painting onto 3D mesh surfaces using shader masking.',
      videoId: 'ruPxp6yTPZI',
      thumbnail: 'https://img.youtube.com/vi/ruPxp6yTPZI/maxresdefault.jpg',
      primaryUrl: 'https://www.youtube.com/watch?v=ruPxp6yTPZI',
      primaryLabel: 'Watch Video'
    }
  ]

};

/* ── Project detail page data ───────────────────────────────────
   Used by projects/game.html?id=<slug>
────────────────────────────────────────────────────────────── */
var PROJECT_DETAILS = {

  'master-sab': {
    title: 'Master Sab',
    type: 'game',
    studio: 'Freelance — RBD Software & Technology',
    period: '2023',
    tags: ['Unity', 'WebGL', 'C#', '3D Simulation', 'EdTech'],
    thumbnail: 'https://img.youtube.com/vi/dO3UCShrYzs/maxresdefault.jpg',
    videoId: 'dO3UCShrYzs',
    externalUrl: 'https://mastersab.com',
    description: "Freelance contract to build the initial MVP of Master Sab — Bangladesh's first 3D interactive science education platform. The platform now serves 45,000+ active students across hundreds of institutions including Notre Dame College and Dhaka College. I designed the core simulation framework, built the 3D visualization systems, and delivered the initial chapter demos for biology, chemistry and physics.",
    contributions: [
      {
        heading: 'Core Architecture',
        bullets: [
          'Designed the simulation framework and content pipeline that all subsequent 3D lessons are built on',
          'Established coding standards and architecture patterns for the development team to follow',
          'Built a scalable system allowing new subject content to be added without engineering changes'
        ]
      },
      {
        heading: '3D Visualization Engine',
        bullets: [
          'Built interactive 3D models for science concepts — biology cells, chemistry molecules, physics simulations',
          'Implemented real-time rotation, zoom and annotation systems for educational interaction',
          'Exported to WebGL for browser-based delivery across desktop, mobile and smartboard'
        ]
      },
      {
        heading: 'Visual Effects & Polish',
        bullets: [
          'Particle systems and material effects for educational simulations',
          'Smooth camera transitions and guided tour sequences for each lesson',
          'Performance optimization for low-end devices common in Bangladeshi schools'
        ]
      },
      {
        heading: 'MVP Delivery',
        bullets: [
          'Delivered the first working chapter demo used to validate the product',
          'Demo was used to onboard first paying institutions and secure further investment',
          'Platform has since grown to 45,000+ active students and 300+ institutions'
        ]
      }
    ]
  },

  'vr-painting': {
    title: 'VR Painting App',
    type: 'game',
    studio: 'Solo',
    period: '2024',
    tags: ['Unreal Engine 5.3', 'C++', 'VR', 'Meta XR SDK'],
    thumbnail: 'https://img.youtube.com/vi/v4wqSd0LLTU/hqdefault.jpg',
    videoId: 'v4wqSd0LLTU',
    githubUrl: 'https://github.com/bevanator/VRWidgetsUI',
    description: 'A VR painting application built in Unreal Engine 5.3. Users can paint in 3D space using physics-based brush tools with full hand tracking support.',
    contributions: []
  },

  'korea-lh-archviz': {
    title: 'Korea LH Apartment ArchViz VR',
    type: 'game',
    studio: 'Vinacts',
    period: '2024',
    tags: ['Unreal Engine 5', 'VR', 'C++', 'Architectural Visualization', 'Meta XR SDK'],
    thumbnail: 'https://img.youtube.com/vi/b19efGg1mOI/maxresdefault.jpg',
    videoId: 'b19efGg1mOI',
    description: 'An interactive VR architectural visualization project developed at Vinacts for Korea Land and Housing Corporation (LH). Users can explore a residential apartment complex in full VR, walking through units and common spaces in real scale with real-time Unreal Engine 5 rendering.',
    contributions: [
      {
        heading: 'VR Walkthrough System',
        bullets: [
          'Built a smooth VR locomotion system for apartment exploration',
          'Implemented teleport and smooth movement modes for different user comfort levels',
          'Optimized scene for consistent VR frame rates on target hardware'
        ]
      },
      {
        heading: 'Visual Fidelity',
        bullets: [
          'Lumen global illumination for real-time accurate lighting throughout the apartment',
          'High-fidelity material and texture work for walls, floors, furniture and fixtures',
          'Day/night lighting cycle to showcase the apartment in different conditions'
        ]
      }
    ]
  },

  'beverage-viz': {
    title: 'Beverage Product Visualizer',
    type: 'game',
    studio: 'Vinacts',
    period: '2024',
    tags: ['Unreal Engine 5', 'Path Tracing', 'C++', 'Product Visualization', 'Real-time Rendering'],
    thumbnail: 'https://img.youtube.com/vi/j2M_cnL67vQ/maxresdefault.jpg',
    videoId: 'j2M_cnL67vQ',
    description: 'A cinematic-quality real-time product visualization application built in Unreal Engine 5 using path tracing. Built for beverage brand marketing and showcase — allowing clients to view products under different lighting conditions, materials and environments without a photoshoot.',
    contributions: [
      {
        heading: 'Path Traced Rendering',
        bullets: [
          'Implemented Unreal Engine 5 path tracing pipeline for photorealistic product rendering',
          'Custom material setup for glass, liquid, label and condensation simulation',
          'Multiple HDRI lighting environments for different presentation contexts'
        ]
      },
      {
        heading: 'Product Configurator',
        bullets: [
          'Real-time material and color switching for different product variants',
          'Camera animation system for cinematic product reveal sequences',
          'Export functionality for marketing stills and video sequences'
        ]
      }
    ]
  },

  'dicom-viz': {
    title: 'DICOM Volumetric Visualizer',
    type: 'game',
    studio: 'Personal Project',
    period: '2024',
    tags: ['Unity', 'C#', 'Docker', 'fo-dicom', 'Ray Marching', 'HLSL', 'Medical Imaging'],
    thumbnail: 'https://img.youtube.com/vi/GLei3Vx2SVE/maxresdefault.jpg',
    videoId: 'GLei3Vx2SVE',
    description: 'A real-time 3D medical imaging viewer built in Unity. Loads actual DICOM files (CT/MRI scan data) and renders them using a custom ray marching shader — supporting volumetric mode for full 3D tissue rendering and density mode for isolating specific structures via threshold adjustment. Backend runs in Docker using the fo-dicom library for DICOM file parsing.',
    contributions: [
      {
        heading: 'Ray Marching Renderer',
        bullets: [
          'Custom HLSL shader implementing ray marching through a 3D texture volume',
          'Adjustable step size, density threshold and opacity controls for real-time exploration',
          'Two render modes: volumetric (full tissue) and density (structure isolation by threshold)'
        ]
      },
      {
        heading: 'DICOM Data Pipeline',
        bullets: [
          'fo-dicom integration for parsing real DICOM series (CT/MRI) into 3D texture data',
          'Docker container handles file serving and DICOM-to-texture conversion',
          'Supports standard DICOM file formats used in clinical medical imaging'
        ]
      },
      {
        heading: 'Unity Frontend',
        bullets: [
          'Full Unity front-end with file loading, real-time camera controls and parameter sliders',
          'Smooth orbit camera for exploring volumetric data from any angle',
          'UI for switching render modes and adjusting density/opacity in real time'
        ]
      }
    ]
  }

};

if (typeof module !== 'undefined') {
  module.exports = { PROJECTS: PROJECTS, PROJECT_DETAILS: PROJECT_DETAILS };
}

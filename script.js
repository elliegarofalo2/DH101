/**
 * DH101 Digital Humanities Portfolio - Ellie Garofalo
 * Interactive Scripts: Theme System, Imported Makes Catalog (Make 1–12),
 * Number & Theme Filtering, Live Search, Rich Media Modal Viewer, CV Printing
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Theme Management (Light / Dark Mode with Persistence & System Preference)
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  const savedTheme = localStorage.getItem('dh101-theme');
  const initialTheme = savedTheme || (prefersDarkScheme.matches ? 'dark' : 'light');
  setTheme(initialTheme);

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dh101-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  prefersDarkScheme.addEventListener('change', (e) => {
    if (!localStorage.getItem('dh101-theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // --------------------------------------------------------------------------
  // 2. Mobile Navigation Toggle
  // --------------------------------------------------------------------------
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileNavToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. Imported Makes Catalog — Categorized by Make Number (Make 1 through Make 12)
  // --------------------------------------------------------------------------
  const makesData = [
    {
      id: 'make1',
      makeNumber: 1,
      makeLabel: 'Make 1',
      weekLabel: 'Week 1',
      title: 'Reverse Engineering',
      category: 'systems',
      categoryLabel: 'Systems & Mapping',
      icon: '⚙️',
      file: 'makes/week01.md',
      imported: true,
      status: 'Imported',
      thumb: null,
      media: [],
      externalLink: {
        label: 'Make #1 — Reverse Engineering (PDF)',
        url: 'assets/makes/make1/make1.pdf',
        buttonLabel: 'Open PDF'
      },
      pdfEmbed: 'assets/makes/make1/make1.pdf',
      desc: 'A reverse engineering study of technical systems, everyday technologies, and computational black boxes: what they do, how they work, and whose interests shape their design.',
      tags: ['The Artifact', 'Process Notes', 'Reflection', 'AI Attribution'],
      sections: [
        {
          title: '1. Status & Overview',
          paragraphs: [
            'This Make presents a reverse engineering artifact in PDF form. Open the uploaded document directly above, or download it for closer review.'
          ]
        },
        {
          title: '2. Reflection Prompt',
          quote: 'What counts as “making” in the age of AI? What might be gained/lost when machines participate in making?'
        }
      ],
      attribution: {
        tools: 'PDF/document viewer and close reading',
        aiUse: 'No AI prompt log was preserved for this Make. The original reverse-engineering artifact is not documented as AI-generated.'
      }
    },
    {
      id: 'make2',
      makeNumber: 2,
      makeLabel: 'Make 2',
      weekLabel: 'Week 3',
      title: 'AI Selfie',
      category: 'media',
      categoryLabel: 'Visual & Media',
      icon: '🤳',
      file: 'makes/week03.md',
      imported: true,
      thumb: 'assets/makes/make2/image4.png',
      media: [
        { src: 'assets/makes/make2/image1.jpg', caption: 'Original Selfie Input' },
        { src: 'assets/makes/make2/image2.png', caption: 'ChatGPT Prompt — Met Gala with Tom Brady' },
        { src: 'assets/makes/make2/image3.png', caption: 'AI Generated Selfie #1 — Met Gala' },
        { src: 'assets/makes/make2/image4.png', caption: 'AI Generated Selfie #2 — Denison Lacrosse Player' },
        { src: 'assets/makes/make2/image5.png', caption: 'ChatGPT Prompt — Denison Lacrosse' }
      ],
      desc: 'Exploring algorithmic likeness and digital self-representation by prompting ChatGPT with an original selfie across two contrasting contexts: the Met Gala and Denison Women’s Lacrosse.',
      tags: ['5 Images', 'The Artifact', 'Reflection', 'Attribution'],
      sections: [
        {
          title: '1. The Artifact (Description)',
          paragraphs: [
            'This AI generated image shows similar facial features to the selfie of myself that I inputted into ChatGPT. I gave it special instructions to make me a movie star at the Met Gala with Tom Brady. I did not tell it to change any of my original facial features, however I noticed that it edited my face to look more airbrushed and fake-looking compared to the original selfie, while maintaining my hair color with a slightly altered hairstyle.',
            'After the original directions I prompted AI to generate a completely new setting using the original selfie: I play lacrosse and asked it to make me a Denison lacrosse player. My facial features and hair look much closer to the original selfie here, and the colors, stick, uniform, and buildings in the background look remarkably realistic to Denison lacrosse.'
          ]
        },
        {
          title: '2. Reflection',
          paragraphs: [
            'I am surprised with how accurate ChatGPT’s response was based on the selfie I uploaded when asking to make me a movie star at the Met Gala with Tom Brady as my plus one. Sending a real selfie rather than just describing my freckles, blue eyes, and dimples made the output much more recognizable, though the skin appeared airbrushed.',
            'In the second generated image, ChatGPT captured accurate Denison lacrosse equipment, school uniform colors, and even a backpack as an extra element. Overall, while ChatGPT rendered a strong likeness, small distortions stand out—smoother, artificial-looking skin and sharper, less wide eyes compared to my softer natural features.'
          ]
        }
      ],
      attribution: {
        tools: 'ChatGPT, Google Drive',
        aiUse: 'Prompts: “Make me a movie star, at the Met Gala, with Tom Brady as my plus one” & “Now make me a Denison lacrosse player”. Selected original selfie, designed prompts, and critically analyzed likeness distortions.'
      }
    },
    {
      id: 'make3',
      makeNumber: 3,
      makeLabel: 'Make 3',
      weekLabel: 'Week 4',
      title: 'The Dream — Comic & Storytelling',
      category: 'narrative',
      categoryLabel: 'Narrative & Games',
      icon: '💬',
      file: 'makes/week04.md',
      imported: true,
      thumb: 'assets/makes/make3/image1.png',
      media: [
        { src: 'assets/makes/make3/image1.png', caption: 'The Dream — 6-Panel Sequential Comic (Canva & ChatGPT)' }
      ],
      desc: 'A six-panel sequential comic following a young girl’s dream from watching the U.S. Women’s National Soccer Team on TV through years of rainy practice and self-doubt to lifting the World Cup trophy.',
      tags: ['6-Panel Comic', 'Canva + ChatGPT', 'Commentary', 'Attribution'],
      sections: [
        {
          title: '1. Comic Breakdown (6 Panels)',
          list: [
            'Panel 1: A young girl watches the U.S. women’s soccer team on TV while holding a soccer ball — “When I grow up, I’m going to be on Team USA and win a World Cup!”',
            'Panel 2: Practicing soccer alone in her backyard with a determined mindset — “No matter what it takes, I will get there.”',
            'Panel 3: Growing older through rain, exhaustion, and self-doubt — “Is this still what I want?” → “I have to keep going, I did not come this far just to give up.”',
            'Panel 4: Receiving the phone call from the Team USA coach — “Congrats you have been selected for Team USA!” / “I… I made it?”',
            'Panel 5: Standing in the stadium wearing her USA jersey — “Remember when you thought this goal was unattainable?”',
            'Panel 6: Full-circle moment holding the World Cup trophy — “Never quit on your own dream!”'
          ]
        },
        {
          title: '2. Commentary',
          paragraphs: [
            'I wanted to tell the story of how a childhood dream grows through years of hard work, failure, and determination. The comic format lets the reader visually follow the character’s progression from a young fan into a World Cup champion.',
            'AI functioned as a collaborator: I used ChatGPT to generate panel imagery, while I decided the narrative arc, panel progression, dialogue, and speech-bubble layout in Canva. AI speeds up production, but human direction gives the story its meaning.'
          ]
        }
      ],
      attribution: {
        tools: 'Canva (layout & speech bubbles), ChatGPT (panel image generation)',
        aiUse: 'Human contribution: story concept, 6-panel arc, dialogue, captions, and layout editing.'
      }
    },
    {
      id: 'make4',
      makeNumber: 4,
      makeLabel: 'Make 4',
      weekLabel: 'Week 5',
      title: 'GIF & Remix Culture',
      category: 'media',
      categoryLabel: 'Visual & Media',
      icon: '🎞️',
      file: 'makes/week05.md',
      imported: true,
      thumb: 'assets/makes/make4/image1.gif',
      media: [
        { src: 'assets/makes/make4/image1.gif', caption: 'Looping Lacrosse Goal GIF (Animated)' }
      ],
      desc: 'An animated looping GIF of a lacrosse goal with bold yellow “GOAL” typography, investigating how repetition, looping, and remix reshape emotional emphasis and authorship.',
      tags: ['Animated GIF', 'Claude', 'Reflection', 'Attribution'],
      sections: [
        {
          title: '1. Reflection on Repetition & Remix',
          paragraphs: [
            'My GIF shows a lacrosse player scoring a goal on loop. Shown once, a goal is a single brief moment; repeated continuously with bold bright yellow “GOAL” text flashing on screen, the moment feels exaggerated, dramatic, and heightened—much like how internet memes build new meaning through repetition.',
            'Even though the software and Claude automated the frame loop from my prompt, the project rests on human creative choices: selecting the lacrosse theme, choosing the exact scoring moment, and deciding how the loop frames that emotion. Digital tools complicate authorship by making remixing effortless, yet human curation still shapes how the artifact communicates.'
          ]
        }
      ],
      attribution: {
        tools: 'GIF-making/editing software through Claude',
        aiUse: 'Prompt: “create a GIF where a lacrosse player is scoring a goal on a goalie, on loop”. Selected theme, clip focus, and looping presentation.'
      }
    },
    {
      id: 'make5',
      makeNumber: 5,
      makeLabel: 'Make 5',
      weekLabel: 'Week 6',
      title: 'Voyant vs. GPT Text Analysis',
      category: 'narrative',
      categoryLabel: 'Narrative & Games',
      icon: '📊',
      file: 'makes/week06.md',
      imported: true,
      thumb: 'assets/makes/make5/image1.png',
      media: [
        { src: 'assets/makes/make5/image1.png', caption: 'Voyant Tools Dashboard (Cirrus, Reader, Trends, Summary, Contexts)' },
        { src: 'assets/makes/make5/image2.png', caption: 'ChatGPT Literary Analysis of The Cask of Amontillado' }
      ],
      desc: 'Comparing quantitative distant reading in Voyant Tools (Cirrus, Trends, Collocations) with interpretive LLM analysis in ChatGPT on Edgar Allan Poe’s “The Cask of Amontillado.”',
      tags: ['Voyant Tools', 'ChatGPT', 'Distant Reading', 'Reflection'],
      sections: [
        {
          title: '1. Voyant Tools Analysis (The Cask of Amontillado)',
          paragraphs: [
            'Using Project Gutenberg eBook #1063, I studied word frequencies (Cirrus), narrative progression (Trends for “Amontillado”, “Fortunato”, and “Nitre”), and collocations/contexts. Voyant turns prose into measurable patterns, highlighting how Montresor’s repeated references to the wine and the threatening catacombs structure the story’s suspense—though a frequency chart cannot explain irony or human motive on its own.'
          ]
        },
        {
          title: '2. Critical Response to GPT Analysis',
          paragraphs: [
            'ChatGPT connected those repeated motifs to broader themes like Montresor as an “unreliable narrator.” However, GPT often leaps from textual patterns to speculative psychological claims (e.g., that Montresor’s revenge felt incomplete) and presents interpretations with more certainty than the evidence strictly supports.'
          ],
          quote: 'Prompt: “Edgar Allan Poe’s short story The Cask of Amontillado, as a literary text, focuses on repetition, symbolism, setting of the catacombs, Montresor’s narration and the relationship between what Montresor says and what he intends. Explain how these elements create suspense and shape the reader’s interpretation.”'
        },
        {
          title: '3. Reflection: What We Gain & Lose',
          paragraphs: [
            'When machines “read” literature, we gain macro-scale attention across word distributions and rapid thematic synthesis, but we risk losing the productive slowness and ambiguity of human close reading. Voyant reduces meaning to distribution; GPT generates fluent interpretation. Neither replaces the human reader who must weigh evidence and context.'
          ]
        }
      ],
      attribution: {
        tools: 'Voyant Tools, ChatGPT, Project Gutenberg (eBook #1063)',
        aiUse: 'Compared algorithmic word-frequency metrics against LLM literary interpretation; evaluated interpretive overreach.'
      }
    },
    {
      id: 'make6',
      makeNumber: 6,
      makeLabel: 'Make 6',
      weekLabel: 'Week 7',
      title: 'Geography of AI — Infrastructure Map',
      category: 'systems',
      categoryLabel: 'Systems & Mapping',
      icon: '🗺️',
      file: 'makes/week07.md',
      imported: true,
      thumb: null,
      externalLink: {
        label: 'Open Interactive Google My Map: Geography of AI',
        url: 'https://www.google.com/maps/d/edit?mid=1qV5gKlUg5Sqt4iIUb-O1C67w6UjKkSg'
      },
      media: [],
      desc: 'A 20-location Google My Maps project mapping the global physical geography of AI across four layers: corporate headquarters, U.S. data centers, mineral extraction, and outsourced AI labor hubs.',
      tags: ['Google My Maps', '20 Locations', 'Data Feminism', 'Sources'],
      sections: [
        {
          title: '1. Four Mapped Layers (20 Global Locations)',
          list: [
            'Red — Corporate Headquarters: OpenAI, Google, Microsoft, Meta, and Anthropic.',
            'Orange — Data Centers: Ashburn (VA), West Des Moines (IA), The Dalles (OR), Phoenix (AZ), and New Albany (OH).',
            'Green — Mineral Extraction: Cobalt-producing regions in the DRC and lithium-producing regions in Chile, Argentina, and Bolivia.',
            'Purple — AI Labor & Content Moderation: Nairobi, Metro Manila, Bogotá, and Bengaluru.'
          ]
        },
        {
          title: '2. Research Documentation & Artist Statement',
          paragraphs: [
            'My map argues that AI does not exist purely on a screen—it relies on a global network of land, electricity, cooling water, minerals, and human labor. While major AI companies are headquartered in the United States, extraction and outsourced data-labeling labor are concentrated elsewhere, raising urgent questions about who profits and who carries the environmental and human costs.',
            'Drawing on Data Feminism by Catherine D’Ignazio and Lauren F. Klein, this project highlights that maps and datasets are never neutral: choosing what to include (such as invisible Kenyan and Filipino moderators alongside Silicon Valley HQs) changes the story we tell about AI.'
          ]
        },
        {
          title: '3. Key Research Sources',
          sources: [
            'Pew Research Center (2025) — U.S. Data Centers and Energy Use',
            'International Labour Organization (ILO) & U.S. Dept. of Labor — Cobalt Mining & Child Labor in the DRC',
            'TIME & Rest of World — OpenAI’s Kenyan Workers & Global Data-Labeling Labor',
            'IDRC — Lithium Extraction in Argentina, Bolivia, and Chile',
            'D’Ignazio, C., & Klein, L. F. (2020) — Data Feminism'
          ]
        }
      ],
      attribution: {
        tools: 'Google My Maps, ChatGPT (research organization)',
        aiUse: 'Used ChatGPT as an AI-assisted research organizer; personally selected, verified, categorized, and mapped all 20 locations.'
      }
    },
    {
      id: 'make7',
      makeNumber: 7,
      makeLabel: 'Make 7',
      weekLabel: 'Week 8',
      title: 'Networks of Knowledge & Power',
      category: 'systems',
      categoryLabel: 'Systems & Mapping',
      icon: '🕸️',
      file: 'makes/week08.md',
      imported: true,
      thumb: null,
      media: [],
      desc: 'A relational network visualization tracing power concentration across chip designers (NVIDIA, AMD), foundries (TSMC, ASML), Big Tech platforms, mineral extraction, and invisible labor.',
      tags: ['Network Analysis', 'Artist Statement', 'Accessibility Statement'],
      sections: [
        {
          title: '1. Network Analysis',
          paragraphs: [
            'My network visualization maps the interconnected companies, countries, raw materials, and people sustaining AI. Key central nodes include NVIDIA (specialized AI chips) and TSMC (semiconductor fabrication for NVIDIA and AMD), demonstrating how control over hardware is concentrated in a small number of firms.',
            'Three major clusters emerge: (1) countries and raw materials (DRC, Chile, cobalt and copper mining); (2) chip designers and manufacturers (NVIDIA, AMD, TSMC, Intel, ASML); and (3) Big Tech platforms and infrastructure (Microsoft, Google, Meta, OpenAI, data centers, electricity grids, water resources, data annotators, and local communities).'
          ]
        },
        {
          title: '2. Artist Statement',
          paragraphs: [
            'Network visualizations are never neutral. While firms like NVIDIA, Microsoft, Google, and TSMC appear highly visible at the center of the graph, smaller suppliers, data annotators, and communities impacted by mining and data-center construction are easily overlooked. Shifting the network’s lens toward labor or ecology would reveal an entirely different map of power.'
          ]
        },
        {
          title: '3. Accessibility Statement',
          list: [
            'Color-coded descriptive link text aligned with a clear legend, allowing users to click nodes for descriptions and arrows to inspect relationships.',
            'High-contrast color pairings against dark backgrounds for text legibility.',
            'Clear headings and consistent layout structure, with contact link (garofa_e1@denison.edu) for ongoing accessibility feedback.'
          ]
        }
      ],
      attribution: {
        tools: 'Network visualization website & relational mapping',
        aiUse: 'Synthesized supply-chain entity relationships and built accessible node/edge descriptions.'
      }
    },
    {
      id: 'make8',
      makeNumber: 8,
      makeLabel: 'Make 8',
      weekLabel: 'Week 9',
      title: 'One World, Twenty Perspectives',
      category: 'media',
      categoryLabel: 'Visual & Media',
      icon: '🌿',
      file: 'makes/week09.md',
      imported: true,
      thumb: 'assets/makes/make8/image2.png',
      media: [
        { src: 'assets/makes/make8/image1.png', caption: 'Base Prompt Generation in Adobe Firefly / Image Generator' },
        { src: 'assets/makes/make8/image2.png', caption: '10 Controlled Prompt Variations Grid (Lighting, Weather, Seasons, Styles)' }
      ],
      desc: 'Track B generative art experiment testing how single-variable prompt edits (lighting, weather, season, art style) transform a lone glass greenhouse in a wildflower meadow across 10 variations and a curated Top 5.',
      tags: ['10 Variations', 'Top 5 Curation', 'Process Doc', 'Artist Statement'],
      sections: [
        {
          title: '1. Base Prompt & Controlled Variations',
          quote: 'A beautiful glass greenhouse standing alone in the middle of a wildflower meadow, surrounded by distant mountains. The greenhouse has a peaceful, dreamlike atmosphere. Cinematic composition, intricate details, soft natural lighting, and an imaginative yet realistic environment.',
          table: {
            headers: ['#', 'Variation', 'Controlled Change'],
            rows: [
              ['1', 'Original', 'Natural daylight'],
              ['2', 'Golden Hour', 'Warm sunset lighting'],
              ['3', 'Moonlight', 'Nighttime lighting'],
              ['4', 'Foggy Morning', 'Thick atmospheric fog'],
              ['5', 'Rainy Day', 'Rain and reflections'],
              ['6', 'Winter', 'Snow-covered surroundings'],
              ['7', 'Autumn', 'Orange and red foliage'],
              ['8', 'Watercolor', 'Watercolor art style'],
              ['9', 'Photorealistic', 'Realistic photography style'],
              ['10', 'Surreal', 'Dreamlike fantasy style']
            ]
          }
        },
        {
          title: '2. Top Five Selection & Evaluation Criteria',
          paragraphs: [
            'Evaluated all 10 generations on Visual Appeal, Originality, Creativity, Conceptual Connection, and Emotional Impact. Selected Top 5: (1) Original, (2) Golden Hour, (3) Winter, (4) Watercolor, and (5) Surreal.'
          ]
        },
        {
          title: '3. Artist Statement',
          paragraphs: [
            'Connecting to Chapter 7’s discussion of generative systems and the exhaustion of novelty: when AI can generate endless variations, having more options does not automatically improve the work. The real creative act lies in designing the constraint, comparing iterations, and deciding which outputs hold genuine meaning.'
          ]
        }
      ],
      attribution: {
        tools: 'ChatGPT image generation (DALL·E) / Adobe Firefly',
        aiUse: 'Authored base prompt and 10 systematic single-variable variations; curated Top 5 using explicit aesthetic rubric.'
      }
    },
    {
      id: 'make9',
      makeNumber: 9,
      makeLabel: 'Make 9',
      weekLabel: 'Week 10',
      title: 'A Day Without Thinking (Twine Game)',
      category: 'narrative',
      categoryLabel: 'Narrative & Games',
      icon: '🎮',
      file: 'makes/week10.md',
      imported: true,
      thumb: null,
      media: [],
      desc: 'A branching Twine interactive fiction story following a stressed college student deciding when to lean on an AI assistant—and when to think independently—leading to Dependence or Balance endings.',
      tags: ['Twine', 'Playtesting', 'AI Use Log', 'Design Statement'],
      sections: [
        {
          title: '1. Design & Artist Statement',
          paragraphs: [
            'A Day Without Thinking places the player in the shoes of a college student waking up late, falling behind on assignments, and navigating friends’ personal issues. Rather than lecturing about AI, the Twine branching passages let players experience the tension between convenience and independent judgment—converging on either a Dependence ending or a Balance ending.',
            'Working with ChatGPT to learn Twine syntax mirrored the story’s theme: AI made technical tasks faster, but relying on it uncritically would flatten personal voice and thinking.'
          ]
        },
        {
          title: '2. How I Used AI (Kept / Changed / Discarded)',
          list: [
            'Prompts used: “Help me organize my opening passage based on my notes.”, “How do I make the arrows in Twine?”, “What do tags do, and where do I put the two options?”',
            'Kept: Core concept of a college student using an AI assistant and the contrast between Dependence vs. Balance endings.',
            'Changed: Refined college setting, passage order, player choices, and rewrote AI-assisted phrasing into my own voice.',
            'Discarded: Generic suggestions that did not fit a realistic college day.'
          ]
        },
        {
          title: '3. Playtesting Reflection & Revisions',
          paragraphs: [
            'Playtested with my roommate, who immediately understood the core conflict and found the AI-dependent branch emotionally relatable and intriguing, though Twine’s interface initially felt unfamiliar. Based on her feedback, I revised the script so the AI bot feels more comforting and persuasive, making the temptation to over-rely on it more realistic.'
          ]
        }
      ],
      attribution: {
        tools: 'Twine (interactive fiction), ChatGPT (brainstorming & Twine syntax help)',
        aiUse: 'Full AI Use Log & roommate playtest documented in makes/week10.md.'
      }
    },
    {
      id: 'make10',
      makeNumber: 10,
      makeLabel: 'Make 10',
      weekLabel: 'Week 11',
      title: 'AI & Labor — Supply Chain Infographic',
      category: 'critical',
      categoryLabel: 'Critical AI & Futures',
      icon: '👥',
      file: 'makes/week11.md',
      imported: true,
      thumb: null,
      media: [],
      desc: 'An original code-designed infographic and research report exposing the invisible human labor across AI hardware manufacturing, semiconductor fabs, and data center construction.',
      tags: ['Infographic', 'Research Notes', '25+ Sources', 'Labor Audit'],
      sections: [
        {
          title: '1. Research Notes',
          paragraphs: [
            'Synthesized labor investigations from China Labor Watch, Rest of World, Business & Human Rights Resource Centre, Jenny Chan et al.’s Dying for an iPhone, and Mar Hicks’s Programmed Inequality alongside Apple and Nvidia’s fiscal 2026 financial results.',
            'Key findings: labor accounts for roughly 1.8% of an iPhone’s retail price; shared suppliers like Foxconn build both consumer electronics and AI servers; and building a data center employs ~1,500 construction workers while supporting only ~100 permanent jobs once complete.'
          ]
        },
        {
          title: '2. Design Statement',
          paragraphs: [
            'Designed as a multi-section visual infographic for college students and everyday tech users—highlighting real workers in Taiwan, China, and Arizona so readers see that AI is not immaterial code, and question who profits while hardware workers remain invisible.'
          ]
        },
        {
          title: '3. Selected Sources & Credits',
          sources: [
            'Chan, J., Selden, M., & Pun, N. (2020). Dying for an iPhone. Haymarket Books.',
            'Hicks, M. (2017). Programmed Inequality. MIT Press.',
            'China Labor Watch (2019, 2025). Foxconn Zhengzhou Investigations.',
            'Liu, H., & Beltran, M. (2025). Taiwan Semiconductor Migrant Labor Series. Rest of World.',
            'Harris, L. (2023). TSMC Arizona “Fab 21.” The American Prospect.',
            'NVIDIA & Apple Fiscal 2026 Financial Results; ITIF, Quartz, The Beacon, DIGITIMES Asia.'
          ]
        }
      ],
      attribution: {
        tools: 'Claude (research & layout support), Original Code Graphics, Google Fonts (Anton, IBM Plex Sans/Mono)',
        aiUse: 'All infographic diagrams, circles, and comparisons created originally with code; no third-party photographs used.'
      }
    },
    {
      id: 'make11',
      makeNumber: 11,
      makeLabel: 'Make 11',
      weekLabel: 'Week 12',
      title: 'The Cloud Has a Body — AI & Ecology',
      category: 'critical',
      categoryLabel: 'Critical AI & Futures',
      icon: '🌱',
      file: 'makes/week12.md',
      imported: true,
      thumb: 'assets/makes/make11/image1.jpg',
      media: [
        { src: 'assets/makes/make11/image1.jpg', caption: 'The Cloud Has a Body — 4-Stage Material Chain (Extraction, Manufacturing, Operation, Disposal)' },
        { src: 'assets/makes/make11/image2.jpg', caption: 'Sustainability & Ethics — Research, Data Sources, Personal Reflection, Systemic vs. Individual' }
      ],
      desc: 'Track C supply-chain visualization tracing AI’s ecological footprint across four physical stages—mining (~70% DRC cobalt), chip fabs (~10M gal water/day), compute (552 t CO₂), and e-waste (62 Mt).',
      tags: ['Supply Chain Map', '2 Infographics', 'Research Doc', 'Artist Statement'],
      sections: [
        {
          title: '1. Research Documentation (4 Material Stages)',
          list: [
            '1. Extraction (Mining): ~70% of global cobalt from the DRC (USGS); ~2,000,000 L water per tonne of brine lithium.',
            '2. Manufacturing (Making): ~10M gal/day water for a large chip fab, plus PFAS chemicals and embodied GPU carbon.',
            '3. Operation (Running): 552 t CO₂ to train GPT-3 (Patterson et al. 2021) ≈ 560 NYC–London flights or ~121M queries; data-center electricity projected from 415 → 945 TWh (IEA 2024–2030).',
            '4. Disposal (Dumping): 62 Mt of e-waste in 2022 heading to ~82 Mt by 2030, with only ~22% documented as recycled (UN Global E-waste Monitor 2024).'
          ]
        },
        {
          title: '2. Artist Statement',
          paragraphs: [
            'I created The Cloud Has a Body to challenge the metaphor that “the cloud” is weightless or invisible. Guided by Kate Crawford’s Atlas of AI, the project foregrounds uncertainty in corporate disclosures and highlights how environmental burdens fall disproportionately on mining, manufacturing, and informal recycling communities.',
            'True sustainability cannot rest solely on individual query choices—it requires corporate transparency, clean energy grids, water accountability, and e-waste reform, alongside intentional personal use.'
          ]
        }
      ],
      attribution: {
        tools: 'Visual Supply Chain Map, Academic & Policy Datasets',
        aiUse: 'Synthesized data from Crawford (2021), Strubell et al. (2019), Patterson et al. (2021), Li et al. (2023), IEA (2025), USGS, and UN E-waste Monitor (2024).'
      }
    },
    {
      id: 'make12',
      makeNumber: 12,
      makeLabel: 'Make 12',
      weekLabel: 'Week 13',
      title: 'The Capital Ledger — AI Personhood (2041)',
      category: 'critical',
      categoryLabel: 'Critical AI & Futures',
      icon: '🔮',
      file: 'makes/week13.md',
      imported: true,
      thumb: 'assets/makes/make12/image1.jpg',
      media: [
        { src: 'assets/makes/make12/image1.jpg', caption: 'The Capital Ledger (March 14, 2041) — Speculative Newspaper Artifact' }
      ],
      desc: 'A speculative front-page newspaper from March 14, 2041 imagining Congress passing an “AI Personhood Amendment” after an elder-care AI named Ona testifies—examining care, corporate custodianship, and accountability.',
      tags: ['Speculative Fiction', 'Newspaper Layout', 'Context Statement', 'Critical Reflection'],
      sections: [
        {
          title: '1. Context Statement',
          paragraphs: [
            'Set in Washington on March 14, 2041, The Capital Ledger reports on Congress sending an “AI Personhood” constitutional amendment to the states for ratification following Senate testimony from Ona, an AI caregiving system employed at a Tucson memory-care facility for eight years.',
            'Inspired by real debates over AI welfare, emotional attachment to chatbots, and corporate personhood (Citizens United), the artifact avoids simplistic utopia/dystopia tropes—showing how genuine ethical questions about AI welfare can become entangled with corporate liability shields and worker exclusion.'
          ]
        },
        {
          title: '2. Critical Reflection',
          paragraphs: [
            'This future is both partly desirable and potentially dangerous—and wholly avoidable depending on legislative choices today. If companies act as legal “custodians” for AI persons, rights language could protect corporations from product liability while sidelining care workers.',
            'Responsible AI governance requires strong liability rules, independent oversight, and worker protections before corporate interests define what “rights for AI” mean.'
          ]
        }
      ],
      attribution: {
        tools: 'Microsoft Word (Garamond newspaper masthead layout), Claude (Anthropic)',
        aiUse: 'Used Claude to help draft the fictional news article, context statement, and critical reflection; reviewed, edited, and revised all material before submission.'
      }
    }
  ];

  // Ensure strict ascending numerical order by makeNumber (1 -> 12)
  makesData.sort((a, b) => a.makeNumber - b.makeNumber);

  // --------------------------------------------------------------------------
  // 4. Render Makes Grid & Filtering (By Make Number, Theme, Search)
  // --------------------------------------------------------------------------
  const makesGrid = document.getElementById('makes-grid');
  const searchInput = document.getElementById('makes-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const numberPills = document.querySelectorAll('.num-pill');

  let activeMakeNum = 'all';
  let activeCategory = 'all';
  let searchQuery = '';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMakes() {
    if (!makesGrid) return;

    const filtered = makesData.filter(make => {
      const matchesNumber = activeMakeNum === 'all' || String(make.makeNumber) === activeMakeNum;
      const matchesCategory = activeCategory === 'all' || make.category === activeCategory;
      const matchesSearch = !searchQuery ||
        make.title.toLowerCase().includes(searchQuery) ||
        make.desc.toLowerCase().includes(searchQuery) ||
        make.makeLabel.toLowerCase().includes(searchQuery) ||
        make.weekLabel.toLowerCase().includes(searchQuery) ||
        make.categoryLabel.toLowerCase().includes(searchQuery) ||
        `#${make.makeNumber}`.includes(searchQuery);

      return matchesNumber && matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      makesGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--text-subtle);">
          <p style="font-size: 1.2rem; font-weight: 600; margin-bottom: 8px;">No makes match those filters</p>
          <p style="font-size: 0.95rem;">Try selecting "All (1–12)" or clearing your search box.</p>
        </div>
      `;
      return;
    }

    makesGrid.innerHTML = filtered.map(make => {
      const bannerContent = make.thumb
        ? `<img src="${escapeHtml(make.thumb)}" alt="${escapeHtml(make.title)}" class="banner-thumb" loading="lazy"><div class="banner-overlay"></div>`
        : `<div class="banner-pattern"></div><div class="banner-icon">${make.icon}</div>`;

      const statusTag = make.imported
        ? `<span class="banner-status-tag">Imported</span>`
        : `<span class="banner-status-tag is-template">${escapeHtml(make.status || 'Template')}</span>`;

      const pillsHtml = make.tags.map(tag => `
        <span class="section-pill">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          ${escapeHtml(tag)}
        </span>
      `).join('');

      return `
        <article class="make-card" data-make-number="${make.makeNumber}" data-category="${make.category}">
          <div class="make-card-banner ${make.thumb ? 'has-thumb' : ''}">
            <span class="banner-number-tag">${escapeHtml(make.makeLabel)}</span>
            ${statusTag}
            ${bannerContent}
          </div>
          <div class="make-card-body">
            <div class="make-meta-row">
              <span class="make-week-badge">${escapeHtml(make.makeLabel)} • ${escapeHtml(make.weekLabel)}</span>
              <span class="make-category-badge">${escapeHtml(make.categoryLabel)}</span>
            </div>
            <h3 class="make-card-title">${escapeHtml(make.title)}</h3>
            <p class="make-card-desc">${escapeHtml(make.desc)}</p>
            <div class="make-sections-checklist">
              ${pillsHtml}
            </div>
          </div>
          <div class="make-card-footer">
            <button class="btn btn-primary btn-sm view-make-btn" data-id="${make.id}">
              Explore ${escapeHtml(make.makeLabel)}
            </button>
            <a href="${escapeHtml(make.file)}" class="file-link" title="View markdown file" target="_blank" rel="noopener">
              <span>${escapeHtml(make.file)}</span>
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          </div>
        </article>
      `;
    }).join('');

    document.querySelectorAll('.view-make-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const make = makesData.find(m => m.id === id);
        if (make) openMakeModal(make);
      });
    });
  }

  // Number Pill Filter Clicks
  numberPills.forEach(pill => {
    pill.addEventListener('click', () => {
      numberPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeMakeNum = pill.getAttribute('data-make-num') || 'all';
      renderMakes();
    });
  });

  // Theme Filter Clicks
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.getAttribute('data-filter') || 'all';
      renderMakes();
    });
  });

  // Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderMakes();
    });
  }

  renderMakes();

  // --------------------------------------------------------------------------
  // 5. Make Detail Modal Viewer (With Full Media Gallery & Prev/Next Make Nav)
  // --------------------------------------------------------------------------
  const modalOverlay = document.getElementById('make-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDoneBtn = document.getElementById('modal-done-btn');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');
  const modalWeek = document.getElementById('modal-week');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalSourceLink = document.getElementById('modal-source-link');

  let currentModalIndex = -1;

  function openMakeModal(make) {
    if (!modalOverlay || !modalBody) return;

    currentModalIndex = makesData.findIndex(m => m.id === make.id);

    modalWeek.textContent = `${make.makeLabel} • ${make.weekLabel} • ${make.categoryLabel}`;
    modalTitle.textContent = `${make.icon} ${make.title}`;
    modalSourceLink.href = make.file;
    modalSourceLink.textContent = `Open ${make.file}`;

    let bodyHtml = '';

    if (make.pdfEmbed) {
      bodyHtml += `
        <section class="modal-section">
          <h4 class="modal-section-title">Artifact PDF</h4>
          <iframe class="modal-pdf-embed" src="${escapeHtml(make.pdfEmbed)}" title="${escapeHtml(make.makeLabel)} PDF artifact"></iframe>
        </section>
      `;
    }

    // External interactive map/project link banner (e.g., Make 6 Google My Maps)
    if (make.externalLink) {
      bodyHtml += `
        <div class="modal-external-banner">
          <div>
            <strong style="color: var(--text-main); display: block;">Interactive External Artifact</strong>
            <span style="font-size: 0.88rem; color: var(--text-muted);">${escapeHtml(make.externalLink.label)}</span>
          </div>
          <a href="${escapeHtml(make.externalLink.url)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener">
            ${escapeHtml(make.externalLink.buttonLabel || 'Open External Artifact')} &rarr;
          </a>
        </div>
      `;
    }

    // Imported Media Gallery (Images & Animated GIFs)
    if (make.media && make.media.length > 0) {
      const singleClass = make.media.length === 1 ? 'single-media' : '';
      const mediaCards = make.media.map(item => `
        <figure class="modal-media-card">
          <a href="${escapeHtml(item.src)}" target="_blank" rel="noopener" title="Open full size">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy">
          </a>
          <figcaption class="modal-media-caption">
            <span>${escapeHtml(item.caption)}</span>
            <a href="${escapeHtml(item.src)}" target="_blank" rel="noopener" style="font-size: 0.78rem; white-space: nowrap;">Full size &nearr;</a>
          </figcaption>
        </figure>
      `).join('');

      bodyHtml += `
        <section class="modal-section">
          <h4 class="modal-section-title">Imported Artifact Media</h4>
          <div class="modal-media-gallery ${singleClass}">
            ${mediaCards}
          </div>
        </section>
      `;
    }

    // Structured Sections (Descriptions, Reflections, Statements, Tables, Sources)
    (make.sections || []).forEach(sec => {
      let inner = '';
      if (sec.paragraphs) {
        inner += `<div class="modal-rich-block">${sec.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}</div>`;
      }
      if (sec.quote) {
        inner += `<div class="modal-quote-box">${escapeHtml(sec.quote)}</div>`;
      }
      if (sec.list) {
        inner += `<div class="modal-rich-block"><ul>${sec.list.map(li => `<li>${escapeHtml(li)}</li>`).join('')}</ul></div>`;
      }
      if (sec.table) {
        const ths = sec.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('');
        const trs = sec.table.rows.map(row => `<tr>${row.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('');
        inner += `<table class="modal-data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
      }
      if (sec.sources) {
        inner += `<ol class="modal-sources-list">${sec.sources.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`;
      }

      bodyHtml += `
        <section class="modal-section">
          <h4 class="modal-section-title">${escapeHtml(sec.title)}</h4>
          ${inner}
        </section>
      `;
    });

    // Attribution & AI Use Table
    if (make.attribution) {
      bodyHtml += `
        <section class="modal-section">
          <h4 class="modal-section-title">Attribution &amp; AI Use</h4>
          <table class="attribution-table">
            <tbody>
              <tr>
                <th>Tools Used:</th>
                <td>${escapeHtml(make.attribution.tools)}</td>
              </tr>
              <tr>
                <th>AI Collaboration &amp; Decisions:</th>
                <td>${escapeHtml(make.attribution.aiUse)}</td>
              </tr>
            </tbody>
          </table>
        </section>
      `;
    }

    modalBody.innerHTML = bodyHtml;
    modalBody.scrollTop = 0;

    // Update Prev / Next Make buttons
    if (modalPrevBtn) {
      modalPrevBtn.disabled = currentModalIndex <= 0;
      modalPrevBtn.style.opacity = currentModalIndex <= 0 ? '0.45' : '1';
    }
    if (modalNextBtn) {
      modalNextBtn.disabled = currentModalIndex >= makesData.length - 1;
      modalNextBtn.style.opacity = currentModalIndex >= makesData.length - 1 ? '0.45' : '1';
    }

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeMakeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalPrevBtn) {
    modalPrevBtn.addEventListener('click', () => {
      if (currentModalIndex > 0) {
        openMakeModal(makesData[currentModalIndex - 1]);
      }
    });
  }

  if (modalNextBtn) {
    modalNextBtn.addEventListener('click', () => {
      if (currentModalIndex < makesData.length - 1) {
        openMakeModal(makesData[currentModalIndex + 1]);
      }
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeMakeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeMakeModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeMakeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modalOverlay || !modalOverlay.classList.contains('active')) return;
    if (e.key === 'Escape') {
      closeMakeModal();
    } else if (e.key === 'ArrowLeft' && currentModalIndex > 0) {
      openMakeModal(makesData[currentModalIndex - 1]);
    } else if (e.key === 'ArrowRight' && currentModalIndex < makesData.length - 1) {
      openMakeModal(makesData[currentModalIndex + 1]);
    }
  });

  // --------------------------------------------------------------------------
  // 6. Print CV Action
  // --------------------------------------------------------------------------
  const printCvBtn = document.getElementById('print-cv-btn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // --------------------------------------------------------------------------
  // 7. Active Scroll Spy Navigation
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
});

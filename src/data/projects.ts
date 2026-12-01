export type CaseStudyScene = {
  title: string;
  description: string;
};

export type CaseStudy = {
  concept: string;
  scenes: CaseStudyScene[];
  visualAssets: string[];
  production: string;
  contribution: string[];
};

export type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  objective: string;
  approach: string;
  image: string;
  video: string;
  tag: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    number: "04",
    category: "DEYE / BRAND POSITIONING",
    title: "Your Authorised Deye Distributor",
    description:
      "Introducing Megapower's authorised Deye distributor positioning and available solar solutions.",
    objective:
      "Build awareness of Megapower's Deye distribution offering.",
    approach:
      "Brand-led storytelling, genuine product visuals and a direct call to action.",
    image: "/images/projects/04-deye-distributor.jpg",
    video: "https://res.cloudinary.com/y3ufbvry/video/upload/04-deye-distributor.mp4",
    tag: "DEYE",
    caseStudy: {
  concept:
    "Position Megapower as the authorised Deye distributor in the market, connecting the Deye brand with a clear local point of contact for customers seeking solar solutions.",

  scenes: [
    {
      title: "Opening — Establishing the Deye connection",
      description:
        "Introduce the Deye brand and establish the subject of the video immediately.",
    },
    {
      title: "Distributor positioning",
      description:
        "Communicate Megapower's authorised distributor positioning and make the relationship between the two brands clear.",
    },
    {
      title: "Product and solution presentation",
      description:
        "Use relevant Deye product visuals to reinforce the availability of the brand's solar solutions.",
    },
    {
      title: "Closing — Call to action",
      description:
        "Direct interested customers to Megapower as their point of contact for Deye products.",
    },
  ],

  visualAssets: [
    "Deye brand imagery",
    "Deye inverter product visuals",
    "Campaign typography and on-screen text",
    "Supporting visual elements used in the final edit",
  ],

  production:
    "A short-form promotional video developed using product-led visuals, on-screen messaging, music and structured editing. The presentation prioritises brand recognition, distributor positioning and a clear customer action.",

  contribution: [
    "Campaign content planning and creative direction",
    "Development of the video concept and messaging",
    "Selection and arrangement of visual assets",
    "Video editing and assembly using Canva Pro",
    "On-screen typography, transitions and visual presentation",
  ],
    },
  },

  {
  number: "05",
  category: "DEYE / PRODUCT EDUCATION",
  title: "Meet Deye",
  description:
    "An introduction to Deye as a solar technology brand, showcasing its inverter products and the solutions behind the name.",
  objective:
    "Build familiarity with the Deye brand and introduce audiences to its inverter solutions.",
  approach:
    "Product-led storytelling using Deye inverter visuals, educational messaging and a clear visual presentation.",
  image: "/images/projects/05-meet-deye.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/05-meet-deye.mp4",
  tag: "DEYE",

  caseStudy: {
    concept:
      "Introduce Deye as a solar technology brand, using its inverter products to help audiences become familiar with the solutions behind the name.",

    scenes: [
      {
        title: "Introducing Deye",
        description:
          "Establish the brand and introduce the subject of the film.",
      },
      {
        title: "Product introduction",
        description:
          "Bring attention to Deye inverter products through product-focused visuals.",
      },
      {
        title: "Technology and application",
        description:
          "Communicate the role of Deye solutions within modern solar energy systems.",
      },
      {
        title: "Closing",
        description:
          "Leave viewers with a clear introduction to the Deye brand and its solutions.",
      },
    ],

    visualAssets: [
      "Deye inverter product photographs",
      "Brand imagery",
      "On-screen text and typography",
      "Supporting campaign visuals",
    ],

    production:
      "A product-led educational introduction assembled using product imagery, structured on-screen messaging, music and visual transitions.",

    contribution: [
      "Creative concept development",
      "Video content planning",
      "Product visual selection and arrangement",
      "Video editing using Canva Pro",
      "Typography and visual storytelling",
    ],
  },
},

  {
    number: "06",
    category: "DEYE / PRODUCT SHOWCASE",
    title: "Deye Solar Solutions",
    description:
      "Showcasing Deye hybrid inverters, high-voltage battery storage and integrated solar solutions.",
    objective:
      "Create awareness of the Deye solutions available through Megapower.",
    approach:
      "A product showcase combining inverter visuals, HV battery systems and solar applications.",
    image: "/images/projects/06-deye-solutions.jpg",
    video: "https://res.cloudinary.com/y3ufbvry/video/upload/06-deye-solutions.mp4",
    tag: "DEYE",
caseStudy: {
  concept:
    "Present Deye's solar solutions as an integrated offering, introducing hybrid inverters and high-voltage battery storage through a focused product showcase.",

  scenes: [
    {
      title: "Opening — Deye solutions",
      description: "Introduce the Deye product range and establish the focus of the showcase.",
    },
    {
      title: "Hybrid inverter showcase",
      description: "Present Deye hybrid inverter products using their product visuals.",
    },
    {
      title: "High-voltage battery storage",
      description: "Introduce the high-voltage battery systems featured in the campaign.",
    },
    {
      title: "Complete solar solutions",
      description: "Bring the product presentation together to communicate the wider solar solutions offering.",
    },
  ],

  visualAssets: [
    "Deye hybrid inverter photographs",
    "High-voltage battery product imagery",
    "Product-focused campaign graphics",
    "On-screen product messaging",
  ],

  production:
    "A product showcase combining inverter and battery visuals with structured text, music and editing to communicate the available Deye solutions.",

  contribution: [
    "Product showcase concept development",
    "Campaign messaging and content planning",
    "Selection and arrangement of product imagery",
    "Video editing using Canva Pro",
    "Visual presentation and typography",
  ],
},
  },
  {
  number: "07",
  category: "RESIDENTIAL SOLAR",
  title: "Power Your Home, Save More",
  description:
    "A residential solar campaign showcasing home installations and how solar can help households manage electricity expenses.",
  objective:
    "Help homeowners understand the potential cost savings and practical value of residential solar solutions.",
  approach:
    "Real residential project footage combined with cost-focused messaging to connect solar technology with everyday household needs.",
  image: "/images/projects/07-residential-solar.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/07-residential-solar.mp4",
  tag: "RESIDENTIAL",

  caseStudy: {
    concept:
      "Present residential solar as a practical household energy solution, connecting real installation visuals with the financial benefits of managing electricity costs.",

    scenes: [
      {
        title: "Opening — The household energy challenge",
        description:
          "Introduce the relevance of electricity costs to everyday household life.",
      },
      {
        title: "Residential solar installation",
        description:
          "Use real project footage to show solar technology being applied in a residential setting.",
      },
      {
        title: "The financial benefit",
        description:
          "Communicate how a properly designed solar system can help households manage electricity expenses.",
      },
      {
        title: "Closing — Consider solar for your home",
        description:
          "Connect the residential solution to Megapower's solar offering.",
      },
    ],

    visualAssets: [
      "Real residential installation footage",
      "Residential solar system visuals",
      "On-screen cost-saving messages",
      "Supporting campaign typography and graphics",
    ],

    production:
      "A project-led promotional video combining real residential footage, cost-focused messaging, music and visual editing to make the benefits of solar relevant to homeowners.",

    contribution: [
      "Residential campaign concept development",
      "Video content planning and messaging",
      "Selection and arrangement of project footage",
      "Video editing using Canva Pro",
      "On-screen typography and visual storytelling",
    ],
  },
},
  {
  number: "08",
  category: "COMMERCIAL SOLAR",
  title: "Reduce Your Business Energy Costs",
  description:
    "A commercial solar campaign showcasing business installations and the potential for solar to help businesses manage electricity expenses.",
  objective:
    "Position solar as a practical energy solution that can help businesses manage operating costs.",
  approach:
    "Real commercial installation footage combined with business-focused messaging around electricity costs and long-term energy value.",
  image: "/images/projects/08-commercial-solar.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/08-commercial-solar.mp4",
  tag: "COMMERCIAL",

  caseStudy: {
    concept:
      "Showcase commercial solar as a strategic energy solution for businesses, connecting real installation work with the financial importance of managing electricity expenses.",

    scenes: [
      {
        title: "Opening — The business energy challenge",
        description:
          "Establish electricity expenses as an important consideration for businesses.",
      },
      {
        title: "Commercial solar installation",
        description:
          "Use real commercial project footage to demonstrate solar solutions in a business environment.",
      },
      {
        title: "Managing operating costs",
        description:
          "Communicate how solar can help businesses manage electricity expenses and improve energy planning.",
      },
      {
        title: "Closing — Explore commercial solar",
        description:
          "Connect the business energy message to Megapower's commercial solar solutions.",
      },
    ],

    visualAssets: [
      "Real commercial installation footage",
      "Commercial solar system visuals",
      "Business-focused cost-saving messages",
      "Campaign typography and supporting graphics",
    ],

    production:
      "A commercial project-focused promotional video combining real installation footage, business-oriented messaging, music and visual editing.",

    contribution: [
      "Commercial campaign concept development",
      "Video content planning and messaging",
      "Selection and arrangement of project footage",
      "Video editing using Canva Pro",
      "On-screen typography and visual storytelling",
    ],
  },
},
  {
  number: "12",
  category: "MEGAPOWER / BRAND AWARENESS",
  title: "Who Is Megapower?",
  description:
    "A brand introduction presenting Megapower Contracting and Energy Solutions, its work and its role in the solar energy sector.",
  objective:
    "Build brand recognition and introduce audiences to Megapower's identity, activities and solar energy solutions.",
  approach:
    "Company-focused storytelling that brings together brand identity, product offerings, distribution activities and project experience.",
  image: "/images/projects/12-who-is-megapower.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/12-who-is-megapower.mp4",
  tag: "MEGAPOWER",

  caseStudy: {
    concept:
      "Create a clear introduction to Megapower, helping audiences understand the company, what it does and its involvement in delivering solar energy solutions.",

    scenes: [
      {
        title: "Opening — Meet Megapower",
        description:
          "Introduce Megapower and establish the company as the subject of the campaign film.",
      },
      {
        title: "Company introduction",
        description:
          "Present the company's identity and its involvement in the solar energy sector.",
      },
      {
        title: "Products and solutions",
        description:
          "Showcase relevant product offerings and the solar solutions associated with Megapower.",
      },
      {
        title: "Distribution and project activities",
        description:
          "Use supporting visuals to communicate the company's distribution activities and involvement in solar projects.",
      },
      {
        title: "Closing — Brand positioning",
        description:
          "Reinforce Megapower's identity and its role as a partner in solar energy solutions.",
      },
    ],

    visualAssets: [
      "Megapower brand identity and logo",
      "Solar product photographs",
      "Distribution and project visuals",
      "Company-related campaign imagery",
      "On-screen messaging and typography",
    ],

    production:
      "A brand-awareness film assembled using company and product visuals, structured messaging, music and video editing to introduce the business and its solar energy activities.",

    contribution: [
      "Brand-awareness concept development",
      "Company storytelling and content planning",
      "Selection and arrangement of brand and product visuals",
      "Video editing using Canva Pro",
      "On-screen messaging and visual presentation",
    ],
  },
},
  {
  number: "13",
  category: "RENEWABLE ENERGY EDUCATION",
  title: "How Does Solar Energy Work?",
  description:
    "An educational campaign explaining how sunlight is converted into usable electricity through solar panels, inverters and battery storage.",
  objective:
    "Make solar energy easier to understand by breaking down the basic components and process of a solar power system.",
  approach:
    "Step-by-step educational storytelling that explains the journey from sunlight to electricity and stored energy.",
  image: "/images/projects/13-how-solar-works.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/13-how-solar-works.mp4",
  tag: "EDUCATION",

  caseStudy: {
    concept:
      "Simplify solar technology through a visual explanation of how the main components of a solar power system work together to generate, convert and store electricity.",

    scenes: [
      {
        title: "Opening — The power of sunlight",
        description:
          "Introduce the question of how sunlight can become electricity and invite viewers into the explanation.",
      },
      {
        title: "Solar panels capture sunlight",
        description:
          "Explain how solar panels capture energy from sunlight and generate electrical power.",
      },
      {
        title: "The inverter converts electricity",
        description:
          "Introduce the inverter and explain its role in converting electricity into a form suitable for use.",
      },
      {
        title: "Battery energy storage",
        description:
          "Explain how batteries store electrical energy for use when solar generation is insufficient or unavailable.",
      },
      {
        title: "Closing — Understand solar",
        description:
          "Bring the process together and encourage audiences to make more informed solar energy decisions.",
      },
    ],

    visualAssets: [
      "Solar panel imagery",
      "Solar inverter product visuals",
      "Battery storage imagery",
      "Solar energy process graphics",
      "Educational on-screen text and typography",
    ],

    production:
      "An educational explainer combining solar product visuals, supporting graphics, structured on-screen messaging, music and visual transitions to simplify a technical subject.",

    contribution: [
      "Educational video concept development",
      "Research and structuring of the explanation",
      "Content planning and messaging",
      "Selection and arrangement of visual assets",
      "Video editing using Canva Pro",
      "On-screen typography and visual storytelling",
    ],
  },
},
  {
  number: "14",
  category: "MEGAPOWER / PROJECT EXPERIENCE",
  title: "Experience Behind Every Project",
  description:
    "A campaign film highlighting the experience, work and practical effort behind solar energy projects delivered by Megapower.",
  objective:
    "Communicate Megapower's project experience and build confidence by highlighting the work involved in delivering solar solutions.",
  approach:
    "Project-led brand storytelling using real project visuals to demonstrate practical experience and the work behind each installation.",
  image: "/images/projects/14-experience-behind-every-project.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/14-experience-behind-every-project.mp4",
  tag: "EXPERIENCE",

  caseStudy: {
    concept:
      "Shift attention from products alone to the experience and work behind solar projects, using project visuals to communicate Megapower's practical involvement in the renewable energy sector.",

    scenes: [
      {
        title: "Opening — Beyond the products",
        description:
          "Establish the idea that successful solar solutions involve more than supplying equipment.",
      },
      {
        title: "The work behind every project",
        description:
          "Use project footage to highlight the practical activities involved in solar installations.",
      },
      {
        title: "Experience in action",
        description:
          "Showcase real project visuals that communicate Megapower's involvement and experience.",
      },
      {
        title: "Closing — Experience you can see",
        description:
          "Reinforce the connection between practical project work and confidence in solar solutions.",
      },
    ],

    visualAssets: [
      "Real solar project footage",
      "Installation and project activity visuals",
      "Megapower brand identity",
      "Campaign typography and on-screen messaging",
    ],

    production:
      "A project-focused brand film combining real-world project visuals, music, structured messaging and cinematic editing to highlight the experience behind solar installations.",

    contribution: [
      "Creative concept development",
      "Project storytelling and content planning",
      "Selection and arrangement of project footage",
      "Video editing using Canva Pro",
      "On-screen typography and visual presentation",
    ],
  },
},
  {
  number: "15",
  category: "RENEWABLE ENERGY EDUCATION",
  title: "Why Switch to Solar?",
  description:
    "An educational campaign exploring the practical benefits of solar energy, including potential electricity savings, energy independence and long-term value.",
  objective:
    "Help audiences understand the potential benefits of switching to solar and make more informed energy decisions.",
  approach:
    "Benefit-led educational storytelling that connects renewable energy with everyday electricity needs and long-term financial considerations.",
  image: "/images/projects/15-why-switch-to-solar.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/15-why-switch-to-solar.mp4",
  tag: "EDUCATION",

  caseStudy: {
    concept:
      "Present solar energy as an alternative worth considering by translating its technical and financial benefits into practical reasons that matter to households and businesses.",

    scenes: [
      {
        title: "Opening — Why consider solar?",
        description:
          "Introduce the question of why more people are considering solar energy as an alternative power solution.",
      },
      {
        title: "Potential electricity savings",
        description:
          "Explore how generating electricity from sunlight can help reduce dependence on grid electricity and potentially manage energy costs.",
      },
      {
        title: "Greater energy independence",
        description:
          "Highlight how solar systems, particularly those with battery storage, can provide greater control over energy use.",
      },
      {
        title: "Long-term value",
        description:
          "Communicate the longer-term value of investing in a properly designed solar energy system.",
      },
      {
        title: "Closing — Make an informed choice",
        description:
          "Encourage viewers to consider their energy needs and explore whether solar is suitable for them.",
      },
    ],

    visualAssets: [
      "Solar panel and installation imagery",
      "Solar inverter and battery visuals",
      "Supporting renewable energy footage",
      "Benefit-focused on-screen messaging",
      "Campaign typography and graphics",
    ],

    production:
      "An educational promotional video combining renewable energy visuals, benefit-led messaging, music and structured editing to communicate the practical reasons for considering solar.",

    contribution: [
      "Educational campaign concept development",
      "Research and structuring of key benefits",
      "Content planning and messaging",
      "Selection and arrangement of visual assets",
      "Video editing using Canva Pro",
      "On-screen typography and visual storytelling",
    ],
  },
},
  {
  number: "16",
  category: "MEGAPOWER / PROJECT SHOWCASE",
  title: "Our Work, Our Projects, Our Impact",
  description:
    "A visual showcase of Megapower's work, solar projects and activities, bringing together real project material to communicate the company's involvement in the renewable energy sector.",
  objective:
    "Showcase Megapower's project work, demonstrate practical involvement and build confidence in the company's solar solutions.",
  approach:
    "Visual project storytelling built around real project footage, installation activities and brand-led presentation.",
  image: "/images/projects/16-our-work-our-projects-our-impact.jpg",
  video: "https://res.cloudinary.com/y3ufbvry/video/upload/16-our-work-our-projects-our-impact.mp4",
  tag: "PROJECTS",

  caseStudy: {
    concept:
      "Bring Megapower's project activities together in one visual showcase, allowing audiences to see the work behind the brand and the practical application of its solar energy solutions.",

    scenes: [
      {
        title: "Opening — Our work",
        description:
          "Introduce the film as a showcase of Megapower's work and project activities.",
      },
      {
        title: "Projects in action",
        description:
          "Use real project footage to present solar installations and practical work.",
      },
      {
        title: "The solutions we deliver",
        description:
          "Connect project visuals with the solar products and solutions involved in the company's work.",
      },
      {
        title: "Our impact",
        description:
          "Bring the featured projects together to reinforce the company's contribution to solar energy solutions.",
      },
      {
        title: "Closing — Megapower",
        description:
          "Finish with a clear brand presentation that reinforces Megapower's identity.",
      },
    ],

    visualAssets: [
      "Real Megapower project footage",
      "Solar installation photographs and videos",
      "Solar product visuals",
      "Megapower brand identity",
      "Campaign typography and supporting graphics",
    ],

    production:
      "A project showcase film combining real project material, product visuals, music and structured editing to create a visual presentation of Megapower's work.",

    contribution: [
      "Project showcase concept development",
      "Campaign storytelling and content planning",
      "Selection and arrangement of project footage",
      "Video editing using Canva Pro",
      "On-screen typography and visual presentation",
    ],
  },
},
];

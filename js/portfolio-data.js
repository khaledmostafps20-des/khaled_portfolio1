/* ============================================================
   Khaled Mostafa — Editable Portfolio Data
   Update links, email, or add project image paths right here.
   ============================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Khaled Mostafa",
    role: "Graphic Designer",
    location: "Ismailia, Egypt",
    currentCompany: "Sustainable Aqua Food",
    availability: "Available for freelance projects",
    // TODO: Confirm spelling ("Khalemostafaps" vs "Khaledmostafaps")
    email: "Khalemostafaps@gmail.com",
    phoneDisplay: "+20 11 54832824",
    phoneHref: "tel:+201154832824",
    whatsappHref: "https://wa.me/201154832824",
    linkedinHref: "https://www.linkedin.com/in/khaled-mostafa-533846315?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    instagramHref: "https://www.instagram.com/khaled_km_21/",
    bio: [
      "I’m Khaled Mostafa, a Graphic Designer passionate about creating impactful visual experiences that combine creativity, storytelling, and strong visual identity.",
      "I specialize in Football Graphics, Social Media Design, Brand Identity, and Video Editing. I have experience working on diverse creative projects and collaborating with clients across different industries.",
      "I’m always looking to develop my skills, explore new creative directions, and transform ideas into compelling visual designs that communicate effectively and leave a lasting impression.",
      "I believe design is more than just creating visuals; it’s about telling stories, communicating ideas, and building identities."
    ],
    specialties: [
      { label: "Football Graphics", tone: "blue" },
      { label: "Social Media Design", tone: "pink" },
      { label: "Brand Identity", tone: "orange" },
      { label: "Video Editing", tone: "purple" }
    ],
    strengths: [
      { title: "Photo manipulation", desc: "Compositing and retouching in Photoshop — building scenes that couldn’t be shot in one frame." },
      { title: "Social media design", desc: "Scroll-stopping posts and campaigns, designed as one cohesive visual system." },
      { title: "Mockups", desc: "Presenting packaging, print, and screen designs in realistic context before production." },
      { title: "How I work", desc: "Creativity, communication, problem solving, and active listening on every brief." }
    ]
  },

  /* Add `image: "assets/your-file.jpg"` to any project to replace the styled placeholder */
  projects: [
    {
      id: "matchday",
      category: "sports",
      year: "2026",
      badge: "Ps",
      theme: "theme-sports",
      eyebrow: "Sports Graphic Design",
      thumbTitle: "Football",
      title: "Football Posters",
      description: "Football posters featuring creative compositions, bold typography, and dynamic photo manipulation.",
      deliverables: "Football Posters · Photo Manipulation",
      image: "assets/football-posters.jpg",
      gallery: [
        { src: "assets/posters/poster-01.jpg", title: "Poster 01" },
        { src: "assets/posters/poster-02.jpg", title: "Poster 02" },
        { src: "assets/posters/poster-03.jpg", title: "Poster 03" },
        { src: "assets/posters/poster-04.jpg", title: "Poster 04" },
        { src: "assets/posters/poster-05.jpg", title: "Poster 05" },
        { src: "assets/posters/poster-06.jpg", title: "Poster 06" },
        { src: "assets/posters/poster-07.jpg", title: "Poster 07" },
        { src: "assets/posters/poster-08.jpg", title: "Poster 08" },
        { src: "assets/posters/poster-09.jpg", title: "Poster 09" },
        { src: "assets/posters/poster-10.jpg", title: "Poster 10" },
        { src: "assets/posters/poster-11.jpg", title: "Poster 11" },
        { src: "assets/posters/poster-12.jpg", title: "Poster 12" },
        { src: "assets/posters/poster-13.jpg", title: "Poster 13" },
        { src: "assets/posters/poster-14.jpg", title: "Poster 14" },
        { src: "assets/posters/poster-15.jpg", title: "Poster 15" },
        { src: "assets/posters/poster-16.jpg", title: "Poster 16" }
      ]
    },
    {
      id: "social",
      category: "social",
      year: "2026",
      badge: "Ps",
      theme: "theme-social",
      eyebrow: "Social Media Design",
      thumbTitle: "Social Visuals",
      title: "Social Media Visuals",
      description: "A collection of creative social media designs crafted to capture attention and build strong visual consistency across platforms.",
      deliverables: "Campaign Posts · Stories · Carousels",
      image: "assets/social-media.jpg",
      objectPosition: "left center",
      collections: [
        {
          id: "dior",
          title: "DIOR",
          description: "Dior Homme Intense fragrance campaign visuals & editorial social posts.",
          deliverables: "6 Designs",
          image: "assets/social/dior/cover.jpg",
          squareCover: true,
          gallery: [
            { src: "assets/social/dior/01.jpg", title: "DIOR 01" },
            { src: "assets/social/dior/02.jpg", title: "DIOR 02" },
            { src: "assets/social/dior/03.jpg", title: "DIOR 03" },
            { src: "assets/social/dior/04.jpg", title: "DIOR 04" },
            { src: "assets/social/dior/05.jpg", title: "DIOR 05" },
            { src: "assets/social/dior/06.jpg", title: "DIOR 06" }
          ]
        },
        {
          id: "fast-bite",
          title: "Fast Bite",
          description: "Delivery campaign posts built around bold typography and punchy visuals.",
          deliverables: "6 Designs",
          image: "assets/social/fast-bite/cover.jpg",
          squareCover: true,
          gallery: [
            { src: "assets/social/fast-bite/01.jpg", title: "Fast Bite 01" },
            { src: "assets/social/fast-bite/02.jpg", title: "Fast Bite 02" },
            { src: "assets/social/fast-bite/03.jpg", title: "Fast Bite 03" },
            { src: "assets/social/fast-bite/04.jpg", title: "Fast Bite 04" },
            { src: "assets/social/fast-bite/05.jpg", title: "Fast Bite 05" },
            { src: "assets/social/fast-bite/06.jpg", title: "Fast Bite 06" }
          ]
        },
        {
          id: "lavazza",
          title: "Lavazza",
          description: "Lavazza Super Crema coffee campaign composites & product social visuals.",
          deliverables: "6 Designs",
          image: "assets/social/lavazza/cover.jpg",
          squareCover: true,
          gallery: [
            { src: "assets/social/lavazza/01.jpg", title: "Lavazza 01" },
            { src: "assets/social/lavazza/02.jpg", title: "Lavazza 02" },
            { src: "assets/social/lavazza/03.jpg", title: "Lavazza 03" },
            { src: "assets/social/lavazza/04.jpg", title: "Lavazza 04" },
            { src: "assets/social/lavazza/05.jpg", title: "Lavazza 05" },
            { src: "assets/social/lavazza/06.jpg", title: "Lavazza 06" }
          ]
        },
        {
          id: "mac",
          title: "MAC",
          description: "Creative McDonald's Big Mac social media manipulations & hero key visuals.",
          deliverables: "6 Designs",
          image: "assets/social/mac/cover.jpg",
          squareCover: true,
          gallery: [
            { src: "assets/social/mac/01.jpg", title: "MAC 01" },
            { src: "assets/social/mac/02.jpg", title: "MAC 02" },
            { src: "assets/social/mac/03.jpg", title: "MAC 03" },
            { src: "assets/social/mac/04.jpg", title: "MAC 04" },
            { src: "assets/social/mac/05.jpg", title: "MAC 05" },
            { src: "assets/social/mac/06.jpg", title: "MAC 06" }
          ]
        }
      ]
    },
    {
      id: "cafehaus",
      category: "branding",
      year: "2026",
      badge: "Ps",
      theme: "theme-cafe",
      eyebrow: "Photo Manipulation",
      thumbTitle: "Manipulation",
      title: "Manipulation Designs",
      description: "Creative photo manipulation and compositing pieces blending storytelling, lighting, and imaginative concepts.",
      deliverables: "Compositing · Retouching · Key Visuals",
      image: "assets/manipulation-designs.jpg",
      beforeAfter: [
        { title: "Ronaldo — Portugal Pool", before: "assets/manipulation/pair-01-b.webp", after: "assets/manipulation/pair-01-a.webp" },
        { title: "The United Trinity", before: "assets/manipulation/pair-02-b.webp", after: "assets/manipulation/pair-02-a.webp" },
        { title: "Norway vs England", before: "assets/manipulation/pair-03-a.jpg", after: "assets/manipulation/pair-03-b.webp" },
        { title: "Cunha — Trident Wave", before: "assets/manipulation/pair-04-b.webp", after: "assets/manipulation/pair-04-a.webp" },
        { title: "World Cup Last Supper", before: "assets/manipulation/pair-05-a.webp", after: "assets/manipulation/pair-05-b.webp" },
        { title: "Haaland — Trophy Room", before: "assets/manipulation/pair-06-a.webp", after: "assets/manipulation/pair-06-b.webp" },
        { title: "AFCON — Building the Cup", before: "assets/manipulation/pair-07-b.webp", after: "assets/manipulation/pair-07-a.webp" },
        { title: "World Cup — Reaching the Trophy", before: "assets/manipulation/pair-08-b.jpg", after: "assets/manipulation/pair-08-a.webp" }
      ]
    },
    {
      id: "brands",
      category: "branding",
      year: "2026",
      badge: "Ai",
      theme: "theme-brand",
      eyebrow: "Club Visual Identity",
      thumbTitle: "Clubs.",
      title: "Clubs Brands Identity",
      description: "Visual identity projects crafted for football clubs and sports brands around bold concepts and cohesive systems.",
      deliverables: "Club Identity · Campaign Systems",
      image: "assets/clubs/cover.jpg",
      collections: [
        {
          id: "real-madrid-egypt",
          title: "RealMadrid with Egyptian Identity",
          description: "Egyptian Edition visual identity concept — palette, crest, kits, trophy visuals & social layers.",
          deliverables: "5 steps · 16 images",
          image: "assets/clubs/real-madrid-cover.jpg",
          squareCover: true,
          objectPosition: "top center",
          blueprint: {
            title: "RealMadrid with Egyptian Identity",
            totalLabel: "5 steps · 16 images",
            components: [
              {
                id: "colors",
                num: "01",
                name: "Color Palette",
                layout: "single",
                items: [
                  { src: "assets/clubs/colors/01.jpg", title: "Egyptian Edition Color Palette Board" }
                ]
              },
              {
                id: "logo",
                num: "02",
                name: "Crest & Logo",
                layout: "grid-5",
                items: [
                  { src: "assets/clubs/logo/01.jpg", title: "Royal Monogram Crest" },
                  { src: "assets/clubs/logo/02.jpg", title: "Corner Flag at Stadium" },
                  { src: "assets/clubs/logo/03.jpg", title: "Crest on Stadium Facade" },
                  { src: "assets/clubs/logo/04.jpg", title: "Flag Against Blue Skies" },
                  { src: "assets/clubs/logo/05.jpg", title: "Crest Lockup Sheet" }
                ]
              },
              {
                id: "kit",
                num: "03",
                name: "Kit & Jersey",
                layout: "grid-5",
                items: [
                  { src: "assets/clubs/kit/01.jpg", title: "Kit Concept 01" },
                  { src: "assets/clubs/kit/02.jpg", title: "Kit Concept 02" },
                  { src: "assets/clubs/kit/03.jpg", title: "Kit Concept 03" },
                  { src: "assets/clubs/kit/04.jpg", title: "Kit Concept 04" },
                  { src: "assets/clubs/kit/05.jpg", title: "Kit Concept 05" }
                ]
              },
              {
                id: "champions",
                num: "04",
                name: "Champions",
                layout: "grid-2",
                items: [
                  { src: "assets/clubs/champions/01.jpg", title: "Trophy Celebration with Statue" },
                  { src: "assets/clubs/champions/02.jpg", title: "Triumphant Trophy Celebration" }
                ]
              },
              {
                id: "designs",
                num: "05",
                name: "Social Designs",
                layout: "grid-3",
                items: [
                  { src: "assets/clubs/designs/01.jpg", title: "Layer 01" },
                  { src: "assets/clubs/designs/02.jpg", title: "Layer 02" },
                  { src: "assets/clubs/designs/03.jpg", title: "Layer 024" }
                ]
              }
            ]
          }
        },
        {
          id: "chelsea-man-united",
          title: "Chelsea with man united",
          description: "Crossover club visual identity blending Chelsea & Manchester United — palette, crest, kits & social posts.",
          deliverables: "4 steps · 18 images",
          image: "assets/clubs/chelsea-united/cover.jpg",
          squareCover: true,
          objectPosition: "top center",
          blueprint: {
            title: "Chelsea with man united",
            totalLabel: "4 steps · 18 images",
            components: [
              {
                id: "colors",
                num: "01",
                name: "Color Palette",
                layout: "single",
                items: [
                  { src: "assets/clubs/chelsea-united/colors/01.jpg", title: "United Chelsea Color Palette Poster" }
                ]
              },
              {
                id: "logo",
                num: "02",
                name: "Crest & Logo",
                layout: "grid-6",
                items: [
                  { src: "assets/clubs/chelsea-united/logo/01.jpg", title: "Crest Concept 01" },
                  { src: "assets/clubs/chelsea-united/logo/02.jpg", title: "Chelsea Pencil Crest" },
                  { src: "assets/clubs/chelsea-united/logo/03.jpg", title: "Crest Concept 03" },
                  { src: "assets/clubs/chelsea-united/logo/04.jpg", title: "Crest Concept 04" },
                  { src: "assets/clubs/chelsea-united/logo/05.jpg", title: "Crest Concept 05" },
                  { src: "assets/clubs/chelsea-united/logo/06.jpg", title: "Crest Mockup" }
                ]
              },
              {
                id: "kit",
                num: "03",
                name: "Kit & Jersey",
                layout: "grid-7",
                items: [
                  { src: "assets/clubs/chelsea-united/kit/01.jpg", title: "Kit Concept 01" },
                  { src: "assets/clubs/chelsea-united/kit/02.jpg", title: "Kit Concept 02" },
                  { src: "assets/clubs/chelsea-united/kit/03.jpg", title: "Kit Concept 03" },
                  { src: "assets/clubs/chelsea-united/kit/04.jpg", title: "Kit Concept 04" },
                  { src: "assets/clubs/chelsea-united/kit/05.jpg", title: "Kit Concept 05" },
                  { src: "assets/clubs/chelsea-united/kit/06.jpg", title: "Kit Concept 06" },
                  { src: "assets/clubs/chelsea-united/kit/07.jpg", title: "Kit Concept 07" }
                ]
              },
              {
                id: "social",
                num: "04",
                name: "Social Designs",
                layout: "grid-4",
                items: [
                  { src: "assets/clubs/chelsea-united/social/01.jpg", title: "Social Post 01" },
                  { src: "assets/clubs/chelsea-united/social/02.jpg", title: "Social Post 02" },
                  { src: "assets/clubs/chelsea-united/social/03.jpg", title: "Full Time Post" },
                  { src: "assets/clubs/chelsea-united/social/04.jpg", title: "Social Post 04" }
                ]
              }
            ]
          }
        }
      ]
    }
  ],

  brandProjects: [
    {
      id: "abu-auf",
      title: "Abu Auf",
      description: "Visual identity refresh — warm coffee palette, Cairo Arabic typography, wordmark & monogram, and packaging mockups.",
      deliverables: "4 steps · 13 images",
      image: "assets/branding/abu-auf/logo/01.jpg",
      blueprint: {
        title: "Abu Auf — Brand Identity",
        totalLabel: "4 steps · 13 images",
        components: [
          {
            id: "colors",
            num: "01",
            name: "Color Palette",
            layout: "grid-2",
            items: [
              { src: "assets/branding/abu-auf/colors/01.jpg", title: "New Brand Color Palette" },
              { src: "assets/branding/abu-auf/colors/02.jpg", title: "Original Color Palette" }
            ]
          },
          {
            id: "fonts",
            num: "02",
            name: "Typography",
            layout: "grid-2",
            items: [
              { src: "assets/branding/abu-auf/fonts/01.jpg", title: "Original Logo Typeface" },
              { src: "assets/branding/abu-auf/fonts/02.jpg", title: "Cairo Arabic Font Specimen" }
            ]
          },
          {
            id: "logo",
            num: "03",
            name: "Logo & Monogram",
            layout: "grid-5",
            items: [
              { src: "assets/branding/abu-auf/logo/01.jpg", title: "Wordmark — Dark Brown" },
              { src: "assets/branding/abu-auf/logo/02.jpg", title: "Wordmark — Golden Brown" },
              { src: "assets/branding/abu-auf/logo/03.jpg", title: "Monogram A — Dark Brown" },
              { src: "assets/branding/abu-auf/logo/04.jpg", title: "Monogram A — Golden Brown" },
              { src: "assets/branding/abu-auf/logo/05.webp", title: "Original Abu Auf Logo" }
            ]
          },
          {
            id: "packing",
            num: "04",
            name: "Packaging",
            layout: "grid-4",
            items: [
              { src: "assets/branding/abu-auf/packing/01.webp", title: "Original Coffee Can" },
              { src: "assets/branding/abu-auf/packing/02.jpg", title: "New Coffee Bag Mockup" },
              { src: "assets/branding/abu-auf/packing/03.jpg", title: "Coffee Bag on Beans" },
              { src: "assets/branding/abu-auf/packing/04.jpg", title: "Original Coffee Pouch" }
            ]
          }
        ]
      }
    },
    {
      id: "fit-flare",
      title: "Fit Flare",
      description: "Sportswear brand identity — bold monogram logo variations paired with apparel, cap, bottle, and outdoor signage mockups.",
      deliverables: "2 steps · 8 images",
      image: "assets/branding/fit-flare/mockup/04.jpg",
      blueprint: {
        title: "Fit Flare — Sport Wear Brand",
        totalLabel: "2 steps · 8 images",
        components: [
          {
            id: "logo",
            num: "01",
            name: "Logo System",
            layout: "grid-4",
            items: [
              { src: "assets/branding/fit-flare/logo/01.jpg", title: "Logo — Black on White" },
              { src: "assets/branding/fit-flare/logo/02.jpg", title: "Logo — White on Red" },
              { src: "assets/branding/fit-flare/logo/03.jpg", title: "Logo — Red on White" },
              { src: "assets/branding/fit-flare/logo/04.jpg", title: "Logo — White on Black" }
            ]
          },
          {
            id: "mockup",
            num: "02",
            name: "Mockups",
            layout: "grid-4",
            items: [
              { src: "assets/branding/fit-flare/mockup/01.webp", title: "Apparel T-Shirt Mockup" },
              { src: "assets/branding/fit-flare/mockup/02.webp", title: "Red Cap Mockup" },
              { src: "assets/branding/fit-flare/mockup/03.jpg", title: "Sport Water Bottle Mockup" },
              { src: "assets/branding/fit-flare/mockup/04.jpg", title: "Outdoor Brand Signage" }
            ]
          }
        ]
      }
    }
  ],

  process: [
    { num: "01", label: "Discover", title: "Understanding the vision", desc: "Understanding the brief, researching references, and defining the creative direction." },
    { num: "02", label: "Concept", title: "Building the idea", desc: "Exploring directions, typography, and color combinations." },
    { num: "03", label: "Design", title: "Bringing ideas to life", desc: "Creating compositions, manipulating images, and developing strong visual elements." },
    { num: "04", label: "Deliver", title: "Perfecting the details", desc: "Refining the final design and preparing high-quality deliverables for every platform." }
  ],

  palette: [
    { name: "Oxblood", hex: "#820101", text: "#ffffff" },
    { name: "Pink", hex: "#FF70B0", text: "#30020d" },
    { name: "Orange", hex: "#EB7D00", text: "#30020d" },
    { name: "Peach", hex: "#F8D6B0", text: "#820101" }
  ]
};

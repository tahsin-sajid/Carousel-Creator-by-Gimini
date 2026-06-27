import { CarouselData } from '../types';

export const SAMPLE_CAROUSEL: CarouselData = {
  projectTitle: "LinkedIn Infographic Masterclass",
  accompanyingPostText: `Most B2B carousels fail on LinkedIn for 1 simple reason:

They look like boring 2012 PowerPoint slides.

If you want to stop the scroll and drive massive inbound leads, you need to think like an Information Designer:

1/ Strong Hook Cover (High contrast + curiosity gap)
2/ Visual Architecture (Diagrams, boxes, and directional flow)
3/ Scannable Micro-Copy (No dense text paragraphs)
4/ Explanatory Captions (Guide the eye naturally)
5/ High-Value Summary Checklist (Drive bookmarks & saves)

I broke down the exact 6-slide infographic framework top creators use to get 500k+ views.

Swipe through the carousel below to see the blueprint âž¡ï¸

***
â™»ï¸ Repost this to help your network build better carousels.
ðŸ”– Save this post for your next content batch.`,
  hashtags: ["#LinkedInGrowth", "#ContentStrategy", "#Infographics", "#B2BMarketing", "#Design"],
  slides: [
    {
      id: "slide_1",
      slideNumber: 1,
      layout: "cover_hook",
      title: "HOW TO TURN BORING POSTS INTO VIRAL INFOGRAPHICS",
      subtitle: "The 6-Step Visual Carousel Framework Used By Top LinkedIn Creators",
      categoryTag: "CONTENT ARCHITECTURE",
      boxes: [
        {
          id: "b1",
          title: "1080 x 1350 Ratio",
          description: "Portrait format takes up 78% more screen real estate on mobile devices.",
          badge: "CRITICAL SPEC",
          icon: "Maximize2",
          accentColor: "#00F5EF",
          isHighlighted: true
        },
        {
          id: "b2",
          title: "Visual Scannability",
          description: "Humans process visual diagrams 60,000x faster than plain paragraphs.",
          badge: "SCIENCE",
          icon: "Zap",
          accentColor: "#EFA545",
          isHighlighted: false
        }
      ],
      arrowDirection: "none",
      captionExplanation: "Swipe to discover the exact diagram structure that guarantees 3x higher engagement.",
      themeMode: "dark_obsidian"
    },
    {
      id: "slide_2",
      slideNumber: 2,
      layout: "comparison_boxes",
      title: "THE OLD WAY VS. THE INFOGRAPHIC WAY",
      subtitle: "Why dense text carousels get ignored in the modern feed",
      categoryTag: "PARADIGM SHIFT",
      boxes: [
        {
          id: "c1",
          title: "Wall of Text Carousel",
          description: "10 bullet points crammed onto a white slide. Requires heavy cognitive effort to read.",
          badge: "THE OLD WAY",
          icon: "XCircle",
          accentColor: "#FFFFFF",
          isHighlighted: false
        },
        {
          id: "c2",
          title: "Structured Infographic",
          description: "Clear hierarchy, distinct boxes, custom icons, and visual directional flow.",
          badge: "THE NEW WAY",
          icon: "CheckCircle2",
          accentColor: "#00F5EF",
          isHighlighted: true
        }
      ],
      arrowDirection: "horizontal",
      captionExplanation: "Visual anchors reduce reader friction and keep users swiping all the way to slide 6.",
      themeMode: "dark_obsidian"
    },
    {
      id: "slide_3",
      slideNumber: 3,
      layout: "process_arrows",
      title: "THE 3-STAGE READER ATTENTION FUNNEL",
      subtitle: "How to engineer directional flow across your carousel slides",
      categoryTag: "VISUAL FLOW",
      boxes: [
        {
          id: "p1",
          title: "1. The Stop Hook",
          description: "Electric Cyan accent color + bold uppercase promise immediately catches mobile eyes.",
          badge: "0.5 SEC",
          icon: "Target",
          accentColor: "#00F5EF",
          isHighlighted: false
        },
        {
          id: "p2",
          title: "2. Value Extraction",
          description: "Clean diagrams and bite-sized conceptual boxes deliver instant clarity.",
          badge: "3.0 SEC",
          icon: "Cpu",
          accentColor: "#EFA545",
          isHighlighted: true
        },
        {
          id: "p3",
          title: "3. The Save Action",
          description: "High-density cheat sheet summary prompts immediate bookmarks.",
          badge: "VIRAL LOOP",
          icon: "Bookmark",
          accentColor: "#00F5EF",
          isHighlighted: false
        }
      ],
      arrowDirection: "horizontal",
      captionExplanation: "Process arrows act as subtle visual rails guiding reader attention from left to right.",
      themeMode: "dark_obsidian"
    },
    {
      id: "slide_4",
      slideNumber: 4,
      layout: "framework_pillars",
      title: "4 PILLARS OF HIGH-CONVERTING DESIGN",
      subtitle: "Master these core aesthetic rules using our strict Brand Colors",
      categoryTag: "DESIGN PRINCIPLES",
      boxes: [
        {
          id: "f1",
          title: "Obsidian Contrast",
          description: "Deep #0B181A canvas makes bright cyan (#00F5EF) and amber (#EFA545) pop.",
          badge: "PILLAR 1",
          icon: "Layers",
          accentColor: "#00F5EF",
          isHighlighted: true
        },
        {
          id: "f2",
          title: "Generous White Space",
          description: "Leave at least 15% empty padding around all borders so text breathes.",
          badge: "PILLAR 2",
          icon: "Maximize",
          accentColor: "#FFFFFF",
          isHighlighted: false
        },
        {
          id: "f3",
          title: "Iconic Anchors",
          description: "Pair every key concept with a distinct vector icon to boost memory retention.",
          badge: "PILLAR 3",
          icon: "Sparkles",
          accentColor: "#EFA545",
          isHighlighted: false
        },
        {
          id: "f4",
          title: "Micro-Captions",
          description: "Bottom explanatory caption frames the takeaway in 1 digestible sentence.",
          badge: "PILLAR 4",
          icon: "FileText",
          accentColor: "#00F5EF",
          isHighlighted: false
        }
      ],
      arrowDirection: "none",
      captionExplanation: "When design pillars work in harmony, your authority skyrocketing in your niche.",
      themeMode: "dark_obsidian"
    },
    {
      id: "slide_5",
      slideNumber: 5,
      layout: "stats_callout",
      title: "THE ROI OF VISUAL INFOGRAPHICS",
      subtitle: "LinkedIn algorithm data from 10,000+ top performing PDF uploads",
      categoryTag: "ALGORITHM METRICS",
      boxes: [
        {
          id: "s1",
          title: "3.4x Higher Dwell Time",
          description: "PDF carousels keep users on your post longer than any other format on LinkedIn.",
          badge: "ALGORITHM HACK",
          icon: "TrendingUp",
          accentColor: "#00F5EF",
          isHighlighted: true
        },
        {
          id: "s2",
          title: "42% More Bookmarks",
          description: "Diagram cheat sheets are saved at record rates, triggering virality.",
          badge: "VIRAL REACH",
          icon: "Award",
          accentColor: "#EFA545",
          isHighlighted: true
        }
      ],
      arrowDirection: "vertical",
      captionExplanation: "Dwell time is the #1 signal LinkedIn uses to distribute your post to a broader audience.",
      themeMode: "dark_obsidian"
    },
    {
      id: "slide_6",
      slideNumber: 6,
      layout: "summary_cta",
      title: "YOUR INFOGRAPHIC LAUNCH CHECKLIST",
      subtitle: "Save this blueprint & follow these steps before your next post",
      categoryTag: "ACTION PLAN",
      boxes: [
        {
          id: "l1",
          title: "Export as High-Res PDF",
          description: "Never upload separate PNGs. Uploading as 1 unified document activates carousel swiping.",
          badge: "STEP 1",
          icon: "CheckCircle2",
          accentColor: "#00F5EF",
          isHighlighted: true
        },
        {
          id: "l2",
          title: "Write a Punchy Caption",
          description: "Hook them in line 1, tease the slides, and tell them to swipe through the PDF.",
          badge: "STEP 2",
          icon: "MessageSquare",
          accentColor: "#EFA545",
          isHighlighted: false
        },
        {
          id: "l3",
          title: "Engage First 60 Mins",
          description: "Reply to every early comment with a 5+ word thoughtful response to boost velocity.",
          badge: "STEP 3",
          icon: "Rocket",
          accentColor: "#00F5EF",
          isHighlighted: false
        }
      ],
      arrowDirection: "none",
      captionExplanation: "HIT REPOST â™»ï¸  to share this blueprint. FOLLOW for daily B2B growth systems.",
      themeMode: "dark_obsidian"
    }
  ]
};

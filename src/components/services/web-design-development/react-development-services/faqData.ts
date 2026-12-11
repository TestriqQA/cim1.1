// FAQ for /services/web-design-development/react-development-services.
// Shown by FAQ.tsx and sent as FAQPage JSON-LD by the page, so the visible text and the
// schema always match. Plain strings only. Questions must not repeat any other page's FAQ.
export const REACT_FAQS: Array<{ question: string; answer: string }> = [
    {
        question: "How much does React development cost?",
        answer:
            "React development cost depends on the number of screens and user roles, the systems the app connects to, and whether it needs server rendering. A small internal tool costs far less than a multi-role SaaS product. Share your requirements and Cinute InfoMedia will estimate the work against those factors.",
    },
    {
        question: "Should we use plain React or Next.js for our project?",
        answer:
            "Use plain React for apps that sit behind a login, and Next.js when public pages must rank in search or load fast on the first visit. The React documentation itself recommends starting most new apps with a framework such as Next.js. We make this decision with you during discovery and put the reasons in writing.",
    },
    {
        question: "Is a React website bad for SEO?",
        answer:
            "Not when its public pages are rendered on the server or at build time. A React app that renders only in the browser can be slower to index and slower on first load, which is why we use Next.js for pages that need to rank. Screens behind a login do not need SEO, so plain React is fine there.",
    },
    {
        question: "Can you move our Create React App or jQuery front end to modern React?",
        answer:
            "Yes. The React team deprecated Create React App for new apps in February 2025 and recommends moving to a framework or a build tool such as Vite. We migrate in stages, screen by screen, so the app keeps working for your users during the move.",
    },
    {
        question: "Do we own the React code, hosting and accounts?",
        answer:
            "Yes. The repository, hosting, domains and third-party accounts are set up in your organisation from the start, and you have access throughout the project. At handover you also receive the documentation needed to run the app without us.",
    },
    {
        question: "How will we see progress during a React project?",
        answer:
            "You see working software on a staging site at the end of every two-week sprint. Your product manager joins the demo, sets priorities for the next sprint and receives short written notes on what shipped.",
    },
    {
        question: "What happens if our requirements change halfway through?",
        answer:
            "Changes go into the next sprint, and we tell you the effect on timeline and cost before work starts. Because a React app is built from separate components, changing one part rarely means rebuilding others.",
    },
    {
        question: "Can our React web app share code with a mobile app later?",
        answer:
            "Partly. React Native uses the same React concepts, so business rules, validation and API code can often be shared, while screens are built for each platform. If a mobile app is on your roadmap, we plan the web code with that in mind.",
    },
];

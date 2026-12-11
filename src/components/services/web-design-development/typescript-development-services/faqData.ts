// FAQ for /services/web-design-development/typescript-development-services.
// Shown by FAQ.tsx and sent as FAQPage JSON-LD by the page, so the visible text and the
// schema always match. Plain strings only. No question may repeat another page's FAQ.
export const TS_FAQS: Array<{ question: string; answer: string }> = [
    {
        question: "How much does it cost to move a JavaScript app to TypeScript?",
        answer:
            "The cost depends on the size of the codebase, how much of it has tests, and how strict the finished code should be. Because the work is done in stages, we estimate each stage separately, so you can stop after any of them. Share your repository or a description of the app and Cinute InfoMedia will send an estimate.",
    },
    {
        question: "Can we switch to TypeScript without pausing new features?",
        answer:
            "Yes. TypeScript can compile JavaScript and TypeScript files side by side, so the codebase is converted one file at a time while your team keeps shipping. Users see no change during the migration.",
    },
    {
        question: "Does TypeScript make a website or app slower?",
        answer:
            "No. Types are removed when the code is compiled, so users run ordinary JavaScript just as before. The only extra cost is at build time, when the type-check runs.",
    },
    {
        question: "Is TypeScript worth it for an MVP?",
        answer:
            "Usually yes, if the MVP will grow into the real product, because its code becomes the base you keep building on. For a throwaway prototype that only tests an idea, plain JavaScript can be quicker.",
    },
    {
        question: "Will TypeScript catch every bug in our code?",
        answer:
            "No. TypeScript catches type mistakes, such as a missing field or the wrong kind of value, before the code runs. Logic errors still need tests, and data arriving from outside the app still needs runtime validation.",
    },
    {
        question: "Do our developers need to learn TypeScript before we start?",
        answer:
            "Not beforehand. TypeScript is JavaScript with types added, so JavaScript developers can read it from the first day. We pair with your team during the migration and leave a short conventions guide.",
    },
    {
        question: "Can Node.js run our TypeScript code directly?",
        answer:
            "Recent versions of Node.js can run TypeScript files by stripping out the types, with no separate compile step. Node.js does not report type errors, though, so a type-check still needs to run in CI.",
    },
    {
        question: "Which frameworks and libraries work with TypeScript?",
        answer:
            "React, Next.js and Node.js all support TypeScript, and most popular libraries either ship their own types or have type packages published under @types. For an older library without types, we write the definitions locally.",
    },
];

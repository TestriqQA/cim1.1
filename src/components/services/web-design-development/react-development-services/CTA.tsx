import { MessagesSquare } from "lucide-react";
import { Badge, CtaButtons, REACT_GRADIENT } from "./shared";

export default function CTA() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
                    <div className="mb-8">
                        <Badge icon={MessagesSquare}>Free React project review</Badge>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        <span style={{ color: "var(--foreground)" }}>Ready to plan your </span>
                        <span style={{ background: REACT_GRADIENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>React project?</span>
                    </h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Tell us what you&apos;re building, or share your existing code. We&apos;ll recommend plain React or Next.js, outline the first release and estimate the work.
                    </p>
                    <CtaButtons primary="Get a free React project review" secondary="Book a 30-minute technical consultation" />
                    <p className="text-sm mt-6" style={{ color: "var(--secondary-text)" }}>
                        Free and no obligation.
                    </p>
                </div>
            </div>
        </section>
    );
}

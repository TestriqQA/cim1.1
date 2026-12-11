import { MessagesSquare } from "lucide-react";
import { Badge, CtaButtons, TS_GRADIENT } from "./shared";

export default function CTA() {
    return (
        <section className="py-16 md:py-20 relative overflow-hidden" style={{ backgroundColor: "var(--background)" }}>
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
                    <div className="mb-8">
                        <Badge icon={MessagesSquare}>Free TypeScript code review</Badge>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        <span style={{ color: "var(--foreground)" }}>Find out what TypeScript </span>
                        <span style={{ background: TS_GRADIENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>would catch in your code</span>
                    </h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto" style={{ color: "var(--secondary-text)" }}>
                        Share your repository or describe your app. We&apos;ll look at a sample of the code, show where types would prevent bugs, and outline a migration plan you can approve stage by stage.
                    </p>
                    <CtaButtons primary="Get a free TypeScript code review" secondary="Book a 30-minute technical consultation" />
                    <p className="text-sm mt-6" style={{ color: "var(--secondary-text)" }}>
                        Free and no obligation.
                    </p>
                </div>
            </div>
        </section>
    );
}

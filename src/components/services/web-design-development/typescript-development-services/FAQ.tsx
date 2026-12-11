import FaqSection from "@/components/ui/FaqSection";
import { TS_FAQS } from "./faqData";
import { ACCENT_TEXT } from "./shared";

export default function FAQ() {
    return (
        <FaqSection
            id="faq"
            faqs={TS_FAQS.map((f) => ({ q: f.question, a: f.answer }))}
            accent={ACCENT_TEXT}
            title="Questions buyers ask about TypeScript development services"
        />
    );
}

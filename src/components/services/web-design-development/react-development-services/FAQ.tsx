import FaqSection from "@/components/ui/FaqSection";
import { REACT_FAQS } from "./faqData";
import { ACCENT_TEXT } from "./shared";

export default function FAQ() {
    return (
        <FaqSection
            id="faq"
            faqs={REACT_FAQS.map((f) => ({ q: f.question, a: f.answer }))}
            accent={ACCENT_TEXT}
            title="React development questions, answered"
        />
    );
}

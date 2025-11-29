"use client";

import { useState } from "react";
import { Container } from "../../_components/ui/container";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How does the Deal Loop work in practice?",
      answer: "The Deal Loop is a weekly review of active opportunities against a short checklist: single-threading, decision criteria, next steps, and close dates. Each deal leaves the review with a dated, owned next step tied to a customer action—or a clear decision to pause or clean it out of the pipeline.",
    },
    {
      question: "Does this replace our CRM?",
      answer: "No. Enterprise Deal OS sits on top of your existing CRM. It defines how you use fields, stages, notes, and activities so that the data reflects reality. The workflows can be run from reports or views you already have in place.",
    },
    {
      question: "How much time does this require per week?",
      answer: "Once the system is set up, most teams run the Deal Loop in about 30 minutes per week per seller. Monthly pipeline scoring and quarterly forecast calibration are batched, and often fit into existing review meetings.",
    },
    {
      question: "How quickly do teams usually see changes?",
      answer: "Most teams notice improvements in deal hygiene and stage accuracy within one cycle, assuming the weekly loop is followed. Forecast stability and quarter-end variance typically improve over a few cycles as the rules are applied consistently.",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 scroll-mt-24" id="faq">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 tracking-tight">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-xl overflow-hidden shadow-sm ring-1 ring-border/40"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <span className="font-medium">{faq.question}</span>
                  <span className="text-muted-foreground">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}


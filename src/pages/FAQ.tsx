import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "هل يمكن تنفيذ مشروع حسب الطلب؟",
      answer: "نعم، نبرمج مشاريع مخصصة بالكامل لاحتياجاتك. نقوم بدراسة متطلباتك بدقة ونقدم الحل الأمثل لها."
    },
    {
      question: "هل تقدمون دعمًا فنيًا بعد التسليم؟",
      answer: "نعم، نقدم خطط دعم متدرجة حسب حجم المشروع لضمان استمرارية عمل النظام بكفاءة."
    },
    {
      question: "ما هي مدة تنفيذ المشروع؟",
      answer: "تختلف المدة حسب نوع وحجم المشروع، وعادة ما تتراوح من أسبوعين للمشاريع البسيطة إلى عدة أشهر للأنظمة المعقدة."
    },
    {
      question: "هل الأسعار ثابتة؟",
      answer: "الأسعار مرنة وتعتمد على المتطلبات التقنية والميزات المطلوبة في المشروع."
    }
  ];

  return (
    <div className="py-16 min-h-[60vh]">
      <div className="container px-4 md:px-8 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">الأسئلة الشائعة</h1>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-right font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

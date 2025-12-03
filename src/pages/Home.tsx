import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Smartphone, Globe, Database, Zap, ShieldCheck, Code, Server } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/10 to-background pt-20 pb-32">
        <div className="container px-4 md:px-8">
          <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-extrabold tracking-tight lg:text-6xl text-slate-900 dark:text-slate-100"
            >
              حلول برمجية تبني <span className="text-primary">مستقبل عملك</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              نحوّل أفكارك إلى منتجات رقمية قوية تعمل بثبات وسرعة، مع تجربة مستخدم مصممة بعناية.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex gap-4"
            >
              <Link to="/contact">
                <Button size="lg" className="text-lg px-8 h-12">ابدأ مشروعك الآن</Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="outline" size="lg" className="text-lg px-8 h-12">شاهد أعمالنا</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="container px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">من نحن</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Baram Tech Solutions شركة تقنية متخصصة في تطوير تطبيقات الموبايل والويب، وبناء أنظمة مخصصة للشركات والمؤسسات. نعمل بمعايير عالية، ونضمن لك حلولًا عملية وقابلة للتطوير.
            </p>
            <Link to="/about">
              <Button variant="link" className="p-0 text-primary text-lg">
                اقرأ المزيد <ArrowLeft className="mr-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="bg-muted rounded-2xl h-[300px] flex items-center justify-center">
             <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=Baram+Tech" alt="About Us" className="rounded-2xl w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">خدماتنا باختصار</h2>
            <p className="text-muted-foreground">نقدم مجموعة متكاملة من الحلول الرقمية</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Smartphone, title: "تطوير تطبيقات موبايل", desc: "تطبيقات Flutter عالية الأداء" },
              { icon: Globe, title: "برمجة مواقع الويب", desc: "أنظمة Laravel ولوحات تحكم" },
              { icon: Database, title: "أنظمة الشركات", desc: "حلول ERP و CRM مخصصة" },
              { icon: Zap, title: "التكامل والربط", desc: "بوابات الدفع وواجهات API" },
              { icon: Code, title: "حلول ذكية", desc: "أتمتة وذكاء اصطناعي" },
              { icon: Server, title: "استضافة المواقع", desc: "سيرفرات سريعة وحماية عالية" },
            ].map((service, index) => (
              <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-lg">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline">عرض جميع الخدمات</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="container px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">لماذا نحن؟</h2>
          <p className="text-muted-foreground">ما يميزنا عن غيرنا في السوق</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "كود نظيف وقابل للصيانة",
            "سرعة في التنفيذ",
            "جودة عالية واختبار دقيق",
            "دعم فني مستمر",
            "أسعار مرنة ومناسبة",
            "حلول قابلة للتطوير مستقبلاً"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-background border rounded-lg">
              <ShieldCheck className="h-6 w-6 text-green-500 flex-shrink-0" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container px-4 md:px-8">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-primary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">هل لديك فكرة مشروع؟</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            دعنا نساعدك في تحويل فكرتك إلى واقع ملموس بأحدث التقنيات وأفضل الممارسات.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="text-primary font-bold">
              تواصل معنا الآن
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

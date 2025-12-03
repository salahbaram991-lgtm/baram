import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Heart, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="flex flex-col gap-12 py-12">
      {/* Header */}
      <section className="container px-4 md:px-8 text-center">
        <h1 className="text-4xl font-bold mb-6">من نحن</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          Baram Tech Solutions هي شركة برمجية تقدم حلولاً رقمية متكاملة للشركات والأفراد. نُركز على الجودة، الأمان، وسهولة الاستخدام، ونلتزم ببناء منتجات طويلة الأمد قابلة للتطوير.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="container px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-primary/5 border-none">
            <CardContent className="p-8 flex flex-col items-center text-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold">رسالتنا</h2>
              <p className="text-muted-foreground">
                تقديم حلول برمجية تساعد العملاء على تحسين إدارة أعمالهم، والتحول الرقمي بشكل فعّال.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-primary/5 border-none">
            <CardContent className="p-8 flex flex-col items-center text-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Eye className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold">رؤيتنا</h2>
              <p className="text-muted-foreground">
                أن نكون شريكًا تقنيًا موثوقًا للشركات في المنطقة، عبر بناء أنظمة قوية تُحقق نتائج ملموسة.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
              <Heart className="text-red-500" /> قيمنا
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {['الإبداع', 'الشفافية', 'الاحترافية', 'الالتزام بالمواعيد', 'التطوير المستمر'].map((value, i) => (
              <div key={i} className="bg-background p-6 rounded-xl shadow-sm text-center font-semibold border hover:border-primary transition-colors">
                {value}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container px-4 md:px-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
            <Users className="h-10 w-10" />
          </div>
          <h2 className="text-3xl font-bold">فريقنا</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            فريق من مطوري Flutter وLaravel ومهندسي نظم وخبراء UI/UX، نعمل بخبرة عملية سابقة في مشاريع متنوعة لقطاعات مختلفة.
          </p>
        </div>
      </section>
    </div>
  );
}

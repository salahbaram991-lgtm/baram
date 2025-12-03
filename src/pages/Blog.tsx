import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Blog() {
  const posts = [
    {
      title: "لماذا يجب أن تمتلك شركتك تطبيقًا؟",
      excerpt: "في عصر التحول الرقمي، أصبح وجود تطبيق جوال لشركتك ضرورة لزيادة الوصول للعملاء...",
      date: "10 أكتوبر 2023",
      author: "فريق التحرير"
    },
    {
      title: "فوائد الأتمتة في تقليل التكلفة",
      excerpt: "كيف يمكن لأتمتة العمليات الروتينية أن توفر على شركتك آلاف الدولارات شهرياً...",
      date: "15 أكتوبر 2023",
      author: "محمد علي"
    },
    {
      title: "كيف تختار منصة مناسبة لمشروعك",
      excerpt: "مقارنة شاملة بين حلول الويب وتطبيقات الموبايل، ومتى تختار كل منهما...",
      date: "20 أكتوبر 2023",
      author: "سارة أحمد"
    },
    {
      title: "أهم 10 ممارسات لكتابة كود نظيف",
      excerpt: "دليل المبرمجين لكتابة كود قابل للصيانة والتطوير على المدى الطويل...",
      date: "25 أكتوبر 2023",
      author: "فريق التطوير"
    },
    {
      title: "مستقبل الذكاء الاصطناعي في الشركات الصغيرة",
      excerpt: "كيف يمكن للشركات الناشئة الاستفادة من أدوات الذكاء الاصطناعي للمنافسة...",
      date: "01 نوفمبر 2023",
      author: "أحمد سامي"
    }
  ];

  return (
    <div className="py-12">
      <div className="container px-4 md:px-8">
        <h1 className="text-4xl font-bold text-center mb-4">المدونة</h1>
        <p className="text-center text-muted-foreground mb-12">
          أحدث المقالات والأخبار التقنية
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Card key={index} className="flex flex-col hover:shadow-md transition-shadow">
              <div className="h-48 bg-muted w-full rounded-t-xl overflow-hidden">
                 <img src={`https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=Blog+${index+1}`} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
                </div>
                <CardTitle className="line-clamp-2 leading-tight">{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
                <Button variant="link" className="p-0 h-auto text-primary">
                  اقرأ المزيد
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Portfolio() {
  const projects = [
    {
      title: "تطبيق سوبر ماركت",
      category: "تطبيق موبايل",
      description: "تطبيق موبايل كامل مع إدارة مخزون، دفع إلكتروني، نظام توصيل، ولوحة تحكم.",
      image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=Supermarket+App"
    },
    {
      title: "نظام إدارة شركات",
      category: "نظام ويب",
      description: "نظام CRM/ERP مخصص لإدارة العملاء، الفوترة، التقارير، والموظفين.",
      image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=CRM+System"
    },
    {
      title: "منصة فيديوهات",
      category: "تطبيق ترفيهي",
      description: "تشبه TikTok، رفع فيديوهات، بث مباشر، لايكات وتعليقات.",
      image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=Video+Platform"
    },
    {
      title: "نظام حجوزات",
      category: "منصة خدمات",
      description: "منصة حجز مواعيد مع دفع إلكتروني وإشعارات.",
      image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=Booking+System"
    },
    {
      title: "أنظمة نقاط بيع",
      category: "نظام مكتبي/ويب",
      description: "برنامج POS متكامل وربط مع الطابعات والفواتير الإلكترونية.",
      image: "https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/e2e8f0/1e293b?text=POS+System"
    },
  ];

  return (
    <div className="py-12">
      <div className="container px-4 md:px-8">
        <h1 className="text-4xl font-bold text-center mb-4">أعمالنا</h1>
        <p className="text-center text-muted-foreground mb-12">
          نماذج من المشاريع التي نفخر بإنجازها
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-background/80 text-foreground hover:bg-background/90 backdrop-blur">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="outline" className="w-full gap-2">
                  عرض التفاصيل <ExternalLink className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

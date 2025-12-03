import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Monitor, Briefcase, Share2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Smartphone,
      title: "تطوير تطبيقات الموبايل",
      description: "نُصمّم ونبرمج تطبيقات Android وiOS باستخدام Flutter، مع واجهات عصرية، أداء عالي، وربط مخصص مع أنظمة الدفع، الخرائط، قواعد البيانات، وغيرها.",
      features: ["تطبيقات توصيل", "متاجر إلكترونية", "أنظمة حجز وخدمات", "تطبيقات خاصة للشركات", "تطبيقات مخصصة حسب الطلب"]
    },
    {
      icon: Monitor,
      title: "تطوير مواقع الويب ولوحات التحكم",
      description: "حلول ويب متكاملة باستخدام Laravel أو Node.js، مع تصميم حديث وتجربة مستخدم عملية.",
      features: ["مواقع شركات", "أنظمة محاسبة", "أنظمة CRM", "أنظمة ERP", "بوابات إلكترونية"]
    },
    {
      icon: Briefcase,
      title: "حلول خاصة للشركات",
      description: "برمجة أنظمة مصممة خصيصًا لاحتياجات شركتك لتحسين الكفاءة التشغيلية.",
      features: ["إدارة الموظفين", "إدارة المستودعات", "إدارة العملاء والفوترة", "أنظمة نقاط بيع POS", "تقارير متقدمة"]
    },
    {
      icon: Share2,
      title: "التكامل والأنظمة الذكية",
      description: "نربط منصاتك مع خدمات خارجية باستخدام API، ونقدّم أتمتة للمهمات المتكررة.",
      features: ["التكامل مع بوابات الدفع", "الربط مع الأنظمة المحاسبية", "أتمتة العمليات", "ذكاء اصطناعي لتحليل البيانات"]
    }
  ];

  return (
    <div className="py-12">
      <div className="container px-4 md:px-8">
        <h1 className="text-4xl font-bold text-center mb-4">خدماتنا</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          نقدم مجموعة شاملة من الخدمات التقنية لتلبية احتياجات عملك المتنامية
        </p>

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-row items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <service.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex flex-wrap gap-2 mt-4">
                  {service.features.map((feature, i) => (
                    <Badge key={i} variant="secondary" className="text-sm py-1 px-3">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

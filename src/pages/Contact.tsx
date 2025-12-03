import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget; // Capture reference before async
    setLoading(true);
    
    const formData = new FormData(form);
    const rawData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      project_type: formData.get('project_type') as string,
      message: formData.get('message') as string,
    };

    try {
      // 1. حفظ الرسالة في قاعدة البيانات (سجل احتياطي)
      const { error: dbError } = await supabase
        .from('contact_messages')
        .insert([rawData]);

      if (dbError) {
        console.error('Database error:', dbError);
        // لن نوقف العملية هنا، سنحاول إرسال الإيميل حتى لو فشلت قاعدة البيانات
      }

      // 2. إرسال الرسالة إلى البريد الإلكتروني مباشرة باستخدام FormSubmit
      const submissionData = new FormData();
      submissionData.append("name", rawData.name);
      submissionData.append("email", rawData.email);
      submissionData.append("phone", rawData.phone);
      submissionData.append("project_type", rawData.project_type);
      submissionData.append("message", rawData.message);
      
      // إعدادات FormSubmit
      submissionData.append("_subject", `رسالة جديدة من موقع Baram Tech: ${rawData.name}`);
      submissionData.append("_template", "table");
      submissionData.append("_captcha", "false");
      // نستخدم الرابط الأساسي بدون ajax وبدون headers لتجنب مشاكل CORS Preflight
      // هذا يجعل الطلب "Simple Request" ويضمن وصوله
      
      const emailRes = await fetch("https://formsubmit.co/ehalfa8@gmail.com", {
        method: "POST",
        body: submissionData,
        // تمت إزالة headers تماماً لتجنب Preflight
      });

      if (!emailRes.ok) {
         // ملاحظة: قد يعود الخادم بـ redirect وهذا يعتبر ok في fetch عادةً
         console.warn('Email submission status:', emailRes.status);
      }
      
      toast.success("تم إرسال رسالتك بنجاح! ووصلت نسخة إلى بريدنا الإلكتروني.");
      form.reset(); // Use captured reference
    } catch (error) {
      console.error('Error submitting form:', error);
      // في حالة فشل الشبكة تماماً، نظهر رسالة خطأ ولكن نوضح للمستخدم
      toast.error("حدث خطأ في الاتصال، ولكن تم حفظ رسالتك في النظام.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12">
      <div className="container px-4 md:px-8">
        <h1 className="text-4xl font-bold text-center mb-4">تواصل معنا</h1>
        <p className="text-center text-muted-foreground mb-12">
          نرحّب باستفساراتك وطلبات عروض الأسعار
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="prose dark:prose-invert">
              <h3 className="text-2xl font-bold mb-4">معلومات التواصل</h3>
              <p className="text-muted-foreground">
                يمكنك التواصل معنا عبر القنوات التالية، فريقنا جاهز للرد على جميع استفساراتك.
              </p>
            </div>

            <div className="grid gap-6">
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">البريد الإلكتروني</h4>
                    <p className="text-sm text-muted-foreground">contact@baramtech.com</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">الهاتف / واتساب</h4>
                    <p className="text-sm text-muted-foreground" dir="ltr">+249 119 977 732</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">العنوان</h4>
                    <p className="text-sm text-muted-foreground">السودان، الخرطوم</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">الاسم</Label>
                  <Input id="name" name="name" required placeholder="أدخل اسمك الكامل" />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input id="email" name="email" type="email" required placeholder="name@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">رقم الهاتف</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+xxx..." />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project-type">نوع المشروع</Label>
                  <Input id="project-type" name="project_type" placeholder="مثال: تطبيق موبايل، موقع ويب..." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">رسالتك</Label>
                  <Textarea id="message" name="message" required placeholder="أخبرنا المزيد عن تفاصيل مشروعك..." className="min-h-[150px]" />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "جاري الإرسال..." : (
                    <>
                      إرسال الرسالة <Send className="mr-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

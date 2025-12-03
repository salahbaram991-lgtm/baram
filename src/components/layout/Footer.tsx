import { Code2, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="container px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-xl">
              <Code2 className="h-8 w-8 text-primary" />
              <span>Baram Tech</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              شركة تقنية متخصصة في تطوير تطبيقات الموبايل والويب، وبناء أنظمة مخصصة للشركات والمؤسسات.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">روابط سريعة</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">خدماتنا</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary transition-colors">أعمالنا</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">المدونة</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">خدماتنا</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>تطوير تطبيقات الموبايل</li>
              <li>برمجة مواقع الويب</li>
              <li>أنظمة ERP/CRM</li>
              <li>حلول الذكاء الاصطناعي</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">تواصل معنا</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@baramtech.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span dir="ltr">+249 119 977 732</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>السودان، الخرطوم</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-slate-400 hover:text-primary"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-primary"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-primary"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-primary"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Baram Tech Solutions. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}

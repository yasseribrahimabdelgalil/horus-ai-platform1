import { ArrowLeft, ArrowRight, Play, CheckCircle2, BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const DashboardPreview = () => (
  <div className="relative w-full max-w-lg mx-auto">
    {/* Glow effect */}
    <div className="absolute inset-0 bg-sky-400/20 blur-3xl rounded-3xl scale-110" />

    {/* Main dashboard card */}
    <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
      {/* Header bar */}
      <div className="bg-slate-900 px-5 py-3 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 text-center text-xs text-slate-400 font-mono">HORUS Dashboard</div>
      </div>

      <div className="p-5 space-y-4">
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'إجمالي المبيعات', val: '٢.٤م', change: '+١٢٪', color: 'sky' },
            { label: 'العملاء', val: '١٨٬٤٢٠', change: '+٨٪', color: 'emerald' },
            { label: 'التحويلات', val: '٣.٧٪', change: '+٢٪', color: 'amber' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-slate-50 rounded-xl p-3 space-y-1">
              <p className="text-xs text-slate-400 truncate">{kpi.label}</p>
              <p className="text-base font-bold text-slate-900">{kpi.val}</p>
              <span className="text-xs font-semibold text-emerald-600">{kpi.change}</span>
            </div>
          ))}
        </div>

        {/* Chart area */}
        <div className="bg-slate-50 rounded-xl p-3">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-700">أداء الإيرادات</p>
            <div className="flex gap-2">
              <Activity className="w-3.5 h-3.5 text-sky-500" />
              <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
          {/* Fake line chart */}
          <svg viewBox="0 0 200 60" className="w-full h-14" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,50 L30,38 L60,42 L90,20 L120,25 L150,12 L180,18 L200,10 L200,60 L0,60 Z" fill="url(#lineGrad)" />
            <path d="M0,50 L30,38 L60,42 L90,20 L120,25 L150,12 L180,18 L200,10" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="150" cy="12" r="3" fill="#0ea5e9" />
          </svg>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-sky-600 rounded-xl p-3 text-white space-y-1">
            <div className="flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              <p className="text-xs font-medium">توزيع المنتجات</p>
            </div>
            <div className="flex gap-1 items-end h-8 pt-1">
              {[60, 40, 80, 55, 70, 90, 45].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-white/30 rounded-sm" />
              ))}
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 space-y-1">
            <div className="flex items-center gap-1.5">
              <PieChart className="w-3.5 h-3.5 text-slate-500" />
              <p className="text-xs font-medium text-slate-700">المناطق</p>
            </div>
            <div className="space-y-1 pt-0.5">
              {[['الرياض', '٤٢٪', 'sky'], ['جدة', '٢٨٪', 'cyan'], ['الدمام', '٣٠٪', 'slate']].map(([city, pct, color]) => (
                <div key={city} className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${color === 'sky' ? 'bg-sky-500' : color === 'cyan' ? 'bg-cyan-500' : 'bg-slate-400'}`} />
                  <span className="text-xs text-slate-600 flex-1">{city}</span>
                  <span className="text-xs font-semibold text-slate-800">{pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Floating cards */}
    <div className="absolute -top-4 -start-6 bg-white rounded-xl shadow-lg border border-slate-100 px-3.5 py-2.5 flex items-center gap-2.5 animate-bounce" style={{ animationDuration: '3s' }}>
      <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-800">تحليل مكتمل</p>
        <p className="text-xs text-slate-400">٣ ثواني</p>
      </div>
    </div>

    <div className="absolute -bottom-3 -end-4 bg-white rounded-xl shadow-lg border border-slate-100 px-3.5 py-2.5 flex items-center gap-2.5 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
      <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center">
        <TrendingUp className="w-4 h-4 text-sky-600" />
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-800">نمو ٢٣٪</p>
        <p className="text-xs text-slate-400">هذا الشهر</p>
      </div>
    </div>
  </div>
);

export function Hero({ onNavigate }: HeroProps) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 end-0 w-[600px] h-[600px] bg-sky-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 start-0 w-[400px] h-[400px] bg-cyan-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: 'radial-gradient(circle, #0ea5e9 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div className="space-y-8 order-2 lg:order-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 border border-sky-200 rounded-full">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            <span className="text-sm font-semibold text-sky-700">{t('hero.badge')}</span>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
              {t('hero.title1')}
              <br />
              <span className="bg-gradient-to-l from-sky-500 to-cyan-600 bg-clip-text text-transparent">
                {t('hero.title2')}
              </span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed max-w-lg">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={() => onNavigate('register')}>
              {t('hero.cta1')}
              <ArrowIcon className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="secondary" className="gap-2">
              <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center">
                <Play className="w-3.5 h-3.5 text-sky-600 fill-sky-600" />
              </div>
              {t('hero.cta2')}
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-5 pt-2">
            {[
              { text: t('hero.trust1') },
              { text: t('hero.trust2') },
              { text: t('hero.trust3') },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="text-sm font-medium text-slate-600">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="order-1 lg:order-2">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}

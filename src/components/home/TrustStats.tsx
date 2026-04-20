import { Users, BarChart2, FileText, Star } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const stats = [
  { icon: Users, valueKey: 'stats.users.val', labelKey: 'stats.users', color: 'sky' },
  { icon: BarChart2, valueKey: 'stats.analyses.val', labelKey: 'stats.analyses', color: 'cyan' },
  { icon: FileText, valueKey: 'stats.reports.val', labelKey: 'stats.reports', color: 'teal' },
  { icon: Star, valueKey: 'stats.satisfaction.val', labelKey: 'stats.satisfaction', color: 'blue' },
];

const colorMap: Record<string, string> = {
  sky: 'text-sky-600 bg-sky-100',
  cyan: 'text-cyan-600 bg-cyan-100',
  teal: 'text-teal-600 bg-teal-100',
  blue: 'text-blue-600 bg-blue-100',
};

export function TrustStats() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-br from-sky-600 via-sky-700 to-cyan-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 end-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 start-0 w-60 h-60 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4" />
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-2">
          <p className="text-sky-200 text-sm font-semibold uppercase tracking-widest">{isRTL ? 'بالأرقام' : 'By The Numbers'}</p>
          <h2 className="text-2xl sm:text-3xl font-black text-white">{isRTL ? 'منصة موثوقة تثق بها الآلاف' : 'A Platform Trusted by Thousands'}</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.labelKey} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center space-y-3 hover:bg-white/15 transition-colors">
                <div className={`w-12 h-12 rounded-xl ${colorMap[stat.color]} mx-auto flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-3xl font-black text-white">{t(stat.valueKey)}</p>
                  <p className="text-sm text-sky-200 mt-1">{t(stat.labelKey)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

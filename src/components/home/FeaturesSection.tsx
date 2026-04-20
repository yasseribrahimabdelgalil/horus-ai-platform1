import { Upload, Wand2, Brain, FileBarChart2, MessageSquare, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const features = [
  { icon: Upload, key: 'upload', step: '01', color: 'sky' },
  { icon: Wand2, key: 'clean', step: '02', color: 'cyan' },
  { icon: Brain, key: 'analysis', step: '03', color: 'teal' },
  { icon: FileBarChart2, key: 'reports', step: '04', color: 'blue' },
  { icon: MessageSquare, key: 'chat', step: '05', color: 'sky' },
  { icon: LayoutDashboard, key: 'dashboard', step: '06', color: 'cyan' },
];

const colorClasses: Record<string, { icon: string; step: string; border: string }> = {
  sky: { icon: 'bg-sky-600 text-white', step: 'text-sky-300 bg-sky-50', border: 'group-hover:border-sky-200' },
  cyan: { icon: 'bg-cyan-600 text-white', step: 'text-cyan-300 bg-cyan-50', border: 'group-hover:border-cyan-200' },
  teal: { icon: 'bg-teal-600 text-white', step: 'text-teal-300 bg-teal-50', border: 'group-hover:border-teal-200' },
  blue: { icon: 'bg-blue-600 text-white', step: 'text-blue-300 bg-blue-50', border: 'group-hover:border-blue-200' },
};

export function FeaturesSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-sm font-semibold text-sky-600 uppercase tracking-widest">{isRTL ? 'القدرات' : 'Capabilities'}</p>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">{t('features.title')}</h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">{t('features.subtitle')}</p>
        </div>

        {/* Workflow indicator */}
        <div className="hidden lg:flex items-center justify-center mb-12 gap-0">
          {features.map((f, i) => (
            <div key={f.key} className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center shadow-md">
                {i + 1}
              </div>
              {i < features.length - 1 && (
                <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-sky-200" />
              )}
            </div>
          ))}
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            const colors = colorClasses[feature.color];
            return (
              <div
                key={feature.key}
                className={`group bg-white rounded-2xl border-2 border-slate-100 ${colors.border} p-6 space-y-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-11 h-11 ${colors.icon} rounded-xl flex items-center justify-center shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-slate-100">{feature.step}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5">{t(`features.${feature.key}`)}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{t(`features.${feature.key}.desc`)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

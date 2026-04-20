import { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown, Zap } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const NAV_ITEMS = [
  { key: 'nav.home', page: 'home' },
  {
    key: 'nav.solutions', labelAr: 'الحلول', labelEn: 'Solutions', page: '', children: [
      { key: 'nav.companies', page: 'companies' },
      { key: 'nav.individuals', page: 'individuals' },
      { key: 'nav.bloggers', page: 'bloggers' },
      { key: 'nav.sellers', page: 'sellers' },
    ]
  },
  { key: 'nav.pricing', page: 'pricing' },
  { key: 'nav.blog', page: 'blog' },
  { key: 'nav.contact', page: 'contact' },
];

export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const { t, lang, setLang, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLabel = (item: typeof NAV_ITEMS[0]) => {
    if ('labelAr' in item) return lang === 'ar' ? item.labelAr : item.labelEn;
    return t(item.key);
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 flex items-center justify-center shadow-md shadow-sky-200">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">HORUS</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.key} className="relative group">
                {item.children ? (
                  <button
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === item.page ? 'text-sky-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                    onMouseEnter={() => setOpenDropdown(item.key)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {navLabel(item)}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => onNavigate(item.page)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === item.page ? 'text-sky-600 bg-sky-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
                  >
                    {navLabel(item)}
                  </button>
                )}
                {item.children && (
                  <div
                    className={`absolute top-full ${isRTL ? 'right-0' : 'left-0'} mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 transition-all duration-200 ${openDropdown === item.key ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1 pointer-events-none'}`}
                    onMouseEnter={() => setOpenDropdown(item.key)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {item.children.map((child) => (
                      <button
                        key={child.key}
                        onClick={() => { onNavigate(child.page); setOpenDropdown(null); }}
                        className="w-full text-start px-4 py-2.5 text-sm text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-colors"
                      >
                        {t(child.key)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'ar' ? 'EN' : 'عر'}</span>
            </button>

            <button
              onClick={() => onNavigate('login')}
              className="hidden sm:block px-4 py-2 text-sm font-semibold text-slate-700 hover:text-sky-600 transition-colors"
            >
              {t('nav.login')}
            </button>

            <Button size="sm" onClick={() => onNavigate('register')}>
              {t('nav.register')}
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.key}>
                {item.children ? (
                  <>
                    <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{navLabel(item)}</div>
                    {item.children.map((child) => (
                      <button key={child.key} onClick={() => { onNavigate(child.page); setMobileOpen(false); }} className="w-full text-start px-6 py-2 text-sm text-slate-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">
                        {t(child.key)}
                      </button>
                    ))}
                  </>
                ) : (
                  <button onClick={() => { onNavigate(item.page); setMobileOpen(false); }} className="w-full text-start px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors">
                    {navLabel(item)}
                  </button>
                )}
              </div>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600">
                <Globe className="w-4 h-4" />
                {lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
              </button>
              <Button variant="outline" fullWidth onClick={() => { onNavigate('login'); setMobileOpen(false); }}>{t('nav.login')}</Button>
              <Button fullWidth onClick={() => { onNavigate('register'); setMobileOpen(false); }}>{t('nav.register')}</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

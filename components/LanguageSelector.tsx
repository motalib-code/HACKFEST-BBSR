import React, { useState } from 'react';
import { useLanguage, LANGUAGES } from '../contexts/LanguageContext';
import { Globe, ChevronDown, Check } from 'lucide-react';

const LanguageSelector: React.FC = () => {
    const { language, setLanguage, t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);

    const currentLang = LANGUAGES.find(l => l.code === language);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm text-slate-200 transition-colors backdrop-blur-sm"
            >
                <Globe size={16} className="text-primary-400" />
                <span className="hidden sm:inline">{currentLang?.flag}</span>
                <span>{currentLang?.nativeName}</span>
                <ChevronDown
                    size={14}
                    className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Dropdown */}
                    <div className="absolute right-0 top-full mt-2 z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden min-w-[180px] animate-fade-in">
                        <div className="p-2 border-b border-slate-700">
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold px-2">
                                {t.language}
                            </p>
                        </div>
                        <div className="py-1">
                            {LANGUAGES.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => {
                                        setLanguage(lang.code);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full px-4 py-2.5 flex items-center gap-3 text-left transition-colors ${language === lang.code
                                            ? 'bg-primary-500/20 text-primary-300'
                                            : 'text-slate-300 hover:bg-slate-800'
                                        }`}
                                >
                                    <span className="text-lg">{lang.flag}</span>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{lang.nativeName}</p>
                                        <p className="text-[10px] text-slate-500">{lang.name}</p>
                                    </div>
                                    {language === lang.code && (
                                        <Check size={16} className="text-primary-400" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default LanguageSelector;

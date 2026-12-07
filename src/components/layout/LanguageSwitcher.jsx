
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { LANGUAGES, useLang } from '../../i18n';

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLanguage =
    LANGUAGES.find((language) => language.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const selectLanguage = (code) => {
    setLang(code);
    setOpen(false);
  };

  return (
    <div
      ref={dropdownRef}
      className={`w-lang w-lang--dropdown ${className}`}
    >
      <button
        type="button"
        className="w-lang__trigger"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <span>{currentLanguage.short}</span>
        <ChevronDown
          size={15}
          className={open ? 'w-lang__chevron is-open' : 'w-lang__chevron'}
        />
      </button>

      {open && (
        <div className="w-lang__menu" role="listbox" aria-label="Languages">
          {LANGUAGES.map((language) => (
            <button
              key={language.code}
              type="button"
              className="w-lang__option"
              role="option"
              aria-selected={lang === language.code}
              onClick={() => selectLanguage(language.code)}
              lang={language.code}
            >
              <span>{language.label}</span>
              {lang === language.code && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

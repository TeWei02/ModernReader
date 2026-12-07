import { useState } from 'react';

const sections = [
  { id: 'hero', label: '首頁' },
  { id: 'vision', label: '專案願景' },
  { id: 'scenarios', label: '應用情境' },
  { id: 'demo', label: '線上原型' },
  { id: 'engine', label: 'HSP引擎' },
  { id: 'progress', label: '開發進度' },
  { id: 'future', label: '未來展望' },
];

export default function Header() {
  const [mobileNavValue, setMobileNavValue] = useState('#hero');

  const handleScroll = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="mt-topbar">
      <div className="container mx-auto flex justify-between items-center gap-4 px-4 py-3">
        {/* 品牌區：Modern Tech 品牌 mark + 署名 */}
        <div className="brand" style={{ color: 'var(--fg)' }}>
          <span className="mark" aria-hidden="true" />
          <span>
            摩登科技 <small>Modern Tech</small>
            <span
              className="block text-[11px] font-medium tracking-[.06em]"
              style={{ color: 'var(--dim2)' }}
            >
              AI 多感官智能閱讀器
            </span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {sections.slice(1).map((section) => (
            <button
              key={section.id}
              onClick={() => handleScroll(section.id)}
              className="mt-navlink cursor-pointer"
            >
              {section.label}
            </button>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <select
            value={mobileNavValue}
            onChange={(e) => {
              setMobileNavValue(e.target.value);
              handleScroll(e.target.value.replace('#', ''));
            }}
            className="rounded-xl px-3 py-2 text-sm"
            style={{ background: 'var(--card)', color: 'var(--fg)', border: '1px solid var(--line)' }}
          >
            {sections.map((section) => (
              <option key={section.id} value={`#${section.id}`}>
                {section.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}

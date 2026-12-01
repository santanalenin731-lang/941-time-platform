import React from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { useLanguage } from '../lib/i18n.tsx';
import { TOOL_GUIDES, ToolGuideId } from '../data/toolGuides';

interface ToolGuideProps {
  toolId: ToolGuideId;
}

export const ToolGuide: React.FC<ToolGuideProps> = ({ toolId }) => {
  const { language } = useLanguage();
  const entry = TOOL_GUIDES[toolId];
  const content = entry[language] ?? entry.en;

  return (
    <aside className="tool-guide" aria-label={content.heading}>
      <div className="tool-guide-head">
        <span className="tool-guide-icon" aria-hidden="true">
          <BookOpen size={15} />
        </span>
        <h2 className="tool-guide-heading">{content.heading}</h2>
      </div>

      <p className="tool-guide-summary">{content.summary}</p>

      <ul className="tool-guide-points">
        {content.points.map((pt, idx) => (
          <li key={idx}>{pt}</li>
        ))}
      </ul>

      <div className="tool-guide-faqs">
        {content.faqs.map((faq, idx) => (
          <details key={idx} className="tool-guide-faq">
            <summary className="tool-guide-faq-q">
              <span>{faq.q}</span>
              <ChevronDown size={15} className="tool-guide-chevron" aria-hidden="true" />
            </summary>
            <p className="tool-guide-faq-a">{faq.a}</p>
          </details>
        ))}
      </div>
    </aside>
  );
};

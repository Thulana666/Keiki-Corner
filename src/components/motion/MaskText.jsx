import { Fragment } from 'react';

/**
 * Text whose words rise into place out of a clipped line when it scrolls
 * into view (styles: .mask-reveal in globals.css, started by RevealObserver).
 * The words stay real text, so screen readers and search engines read the
 * sentence as written. Use for a few headings only.
 */
export default function MaskText({ as: Tag = 'span', text, className = '', delay = 0, style, ...rest }) {
  const words = String(text).split(' ');
  return (
    <Tag
      className={`mask-reveal ${className}`.trim()}
      style={delay ? { ...style, '--mask-delay': `${delay}ms` } : style}
      {...rest}
    >
      {words.map((word, i) => (
        // Words can repeat, so the index is part of the key.
        <Fragment key={`${word}-${i}`}>
          <span className="mask-word">
            <span style={{ '--wi': i }}>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

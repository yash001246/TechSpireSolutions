// Simple accordion. Pass items = [{ q: 'Question', a: 'Answer' }]
export default function Faq({ items }) {
  return (
    <div className="faq-list">
      {items.map((it) => (
        <details key={it.q} className="faq-item">
          <summary>
            <span>{it.q}</span>
            <i className="faq-icon" aria-hidden="true" />
          </summary>
          <p>{it.a}</p>
        </details>
      ))}
    </div>
  );
}
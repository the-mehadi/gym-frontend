export default function TrustBar() {
  const items = [
    "No gym needed",
    "100% online access",
    "Instant enrolment",
    "24/7 community support",
    "Money-back guarantee",
  ];

  return (
    <div className="trust-bar">
      <div className="container">
        <div className="trust-bar-inner">
          {items.map((item, index) => (
            <span key={item} className="trust-bar-item">
              {index > 0 && <span className="trust-bar-divider" aria-hidden="true">|</span>}
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

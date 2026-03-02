const Card = ({ children, className = "" }) => (
    <div className={`bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 shadow-sm ${className}`}>
        {children}
    </div>
);

export default Card;


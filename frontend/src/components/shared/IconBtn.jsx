export default function IconBtn({ T, children, onClick, disabled, tip }) {
  return (
    <button
      className="apc-btn apc-tooltip"
      data-tip={tip}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 30, height: 30, borderRadius: 8, background: T.panelAlt, color: disabled ? T.border : T.text,
        display: "flex", alignItems: "center", justifyContent: "center", opacity: disabled ? 0.5 : 1,
        border: `1px solid ${T.border}`,
      }}
    >
      {children}
    </button>
  );
}

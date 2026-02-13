function CloseButton({ onClick, className }: { className?: string; onClick: () => void }) {
  return (
    <button aria-label="Close menu" className={className} onClick={onClick}>
      <span className="block border-b-2 border-b-current w-5 rotate-45 mb-[-2px]" />
      <span className="block border-b-2 border-b-current w-5 -rotate-45" />
    </button>
  );
}

export default CloseButton;

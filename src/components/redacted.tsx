export default function Redacted({
  label,
  children,
}: {
  label: string;
  children: string;
}) {
  return (
    <span className="bg-current [print-color-adjust:exact]">
      <span aria-hidden="true" className="text-transparent select-none">
        {children}
      </span>
      <span className="text-[0px]">{label}</span>
    </span>
  );
}

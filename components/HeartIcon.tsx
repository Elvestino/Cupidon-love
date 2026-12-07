export const HEART_PATH =
  "M16 28C4 19 0 13 0 8.5 0 3.8 3.6 0.5 8 0.5c3.2 0 6.2 1.8 8 4.6 1.8-2.8 4.8-4.6 8-4.6 4.4 0 8 3.3 8 8 0 4.5-4 10.5-16 19.5z";

export default function HeartIcon({
  className,
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 32 29" aria-hidden="true" focusable="false">
      <path d={HEART_PATH} fill={color} />
    </svg>
  );
}

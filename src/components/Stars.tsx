import { StarIcon } from "./icons";

export function Stars({
  rating,
  size = "sm",
  className = "",
}: {
  rating: number;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const dimension = size === "md" ? "h-4.5 w-4.5" : size === "sm" ? "h-3.5 w-3.5" : "h-3 w-3";
  const rounded = Math.round(rating * 2) / 2;
  return (
    <span className={`inline-flex items-center gap-0.5 text-clay-500 ${className}`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = rounded >= star;
        const half = !fill && rounded >= star - 0.5;
        return (
          <StarIcon
            key={star}
            filled={fill || half}
            className={`${dimension} ${fill || half ? "" : "text-sand-400"}`}
          />
        );
      })}
    </span>
  );
}

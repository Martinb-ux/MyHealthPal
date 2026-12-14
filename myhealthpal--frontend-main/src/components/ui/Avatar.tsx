interface AvatarProps {
  name?: string;
  src?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
};

function getInitials(name: string): string {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0]?.toUpperCase() ?? "?";
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function Avatar({ name, src, size = "md" }: AvatarProps) {
  const cls = `${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold select-none`;

  if (src) {
    return (
      <img
        src={src}
        alt={name ?? "avatar"}
        className={`${cls} object-cover`}
      />
    );
  }

  return (
    <div className={`${cls} bg-blue-100 text-blue-700`}>
      {name ? getInitials(name) : "?"}
    </div>
  );
}

interface BadgeProps {
  label: string;
  variant?: "blue" | "green" | "red" | "gray";
}

const variantMap = {
  blue: "bg-blue-100 text-myblue",
  green: "bg-green-100 text-green-700",
  red: "bg-red-100 text-red-600",
  gray: "bg-gray-100 text-gray-600",
};

export default function Badge({ label, variant = "blue" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantMap[variant]}`}
    >
      {label}
    </span>
  );
}

import { checkPasswordStrength } from "@/lib/password-strength";

interface PasswordStrengthProps {
  password: string;
}

const strengthLevels = [
  {
    label: "Very weak",
    barClassName: "bg-error",
    textClassName: "text-error",
  },
  {
    label: "Weak",
    barClassName: "bg-warning",
    textClassName: "text-warning-text",
  },
  {
    label: "Fair",
    barClassName: "bg-accent",
    textClassName: "text-warning-text",
  },
  {
    label: "Good",
    barClassName: "bg-teal",
    textClassName: "text-info",
  },
  {
    label: "Strong",
    barClassName: "bg-success",
    textClassName: "text-success-text",
  },
] as const;

export function PasswordStrength({
  password,
}: PasswordStrengthProps) {
  if (!password) return null;

  const score = Math.max(
    0,
    Math.min(checkPasswordStrength(password), 4),
  );

  const strength = strengthLevels[score];

  return (
    <div className="mt-2 space-y-1.5">
      <div
        role="meter"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={5}
        aria-valuenow={score + 1}
        aria-valuetext={strength.label}
        className="flex gap-1"
      >
        {strengthLevels.map(({ label }, index) => (
          <div
            key={label}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              index <= score
                ? strength.barClassName
                : "bg-bg-muted"
            }`}
          />
        ))}
      </div>

      <p className={`text-xs ${strength.textClassName}`}>
        Password strength: {strength.label}
      </p>
    </div>
  );
}
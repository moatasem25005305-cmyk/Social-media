import { useState } from "react";
import type { User } from "../../Pages/Types/types";

export default function Avatar({
  user,
  className = "h-10 w-10",
}: {
  user?: Partial<User> | null;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const initial = (user?.name?.trim()?.[0] ?? "?").toUpperCase();

  if (user?.photo && !failed) {
    return (
      <img
        src={user.photo}
        alt={user.name ?? "User"}
        onError={() => setFailed(true)}
        className={`${className} shrink-0 rounded-full object-cover ring-2 ring-line`}
      />
    );
  }
  return (
    <span
      aria-label={user?.name ?? "User"}
      className={`${className} flex shrink-0 items-center justify-center rounded-full text-sm font-bold text-on-accent ring-2 ring-line bg-accent`}
    >
      {initial}
    </span>
  );
}

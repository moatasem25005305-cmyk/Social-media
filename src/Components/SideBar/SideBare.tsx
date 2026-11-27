import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Bookmark,
  ChevronLeft,
  Home,
  LogOut,
  Plus,
  Settings,
  User,
  type LucideIcon,
} from "lucide-react";
import { useMe } from "../../Useme";
import Avatar from "../Avatar/avatar";
import { BrandName, LogoMark } from "../Avatar/logo";

type NavItem = { label: string; to: string; Icon: LucideIcon };

// Notifications live in the bell at the top navbar, not here.
const items: NavItem[] = [
  { label: "Home", to: "/home", Icon: Home },
  { label: "Bookmarks", to: "/bookmarks", Icon: Bookmark },
  { label: "Profile", to: "/profile", Icon: User },
  // opens my profile with the settings panel (theme + change password) already open
  { label: "Settings", to: "/profile?settings=1", Icon: Settings },
];

type SidebarProps = {
  isLoggedIn: boolean;
  collapsed: boolean;
  onToggleCollapse: () => void;
};

export default function Sidebar({ isLoggedIn, collapsed, onToggleCollapse }: SidebarProps) {
  const navigate = useNavigate();
  const { me } = useMe();
  const { search } = useLocation();

  // Profile and Settings are the same page, so tell them apart by the ?settings part
  const onSettings = search.includes("settings=1");
  const on = (to: string, isActive: boolean) =>
    to.includes("settings") ? isActive && onSettings : to === "/profile" ? isActive && !onSettings : isActive;

  // Ask before logging out (desktop button and mobile tab both use this)
  function handleLogout() {
    if (!window.confirm("Are you sure you want to log out?")) return;
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    navigate("/login");
  }

  // Go to Home and put the cursor in the "What's on your mind" box
  function handleCreatePost() {
    navigate("/home");
    setTimeout(() => document.getElementById("post-composer")?.focus(), 80);
  }

  if (!isLoggedIn) return null;

  // Text that disappears when the desktop sidebar is shrunk to icons
  const hide = collapsed ? "hidden" : "";

  return (
    <>
      {/* ---------- Desktop: full-height side panel ---------- */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-line bg-surface transition-[width] duration-300 lg:flex ${
          collapsed ? "w-20" : "w-72"
        }`}
      >

        <div className="relative z-10 flex h-full flex-col">
          {/* Logo */}
          <NavLink
            to="/home"
            className={`flex h-[4.5rem] shrink-0 items-center gap-3 px-6 ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <LogoMark className="h-10 w-10" />
            <span className={hide}>
              <BrandName className="text-2xl" />
            </span>
          </NavLink>

          {/* Links */}
          <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-3">
            {items.map(({ label, to, Icon }) => (
              <NavLink
                key={to}
                to={to}
                title={collapsed ? label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-xl px-4 py-3 text-base font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    collapsed ? "justify-center px-0" : ""
                  } ${
                    on(to, isActive)
                      ? "bg-accent/10 font-semibold text-accent"
                      : "text-ink-2 hover:bg-sunken hover:text-ink"
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className={hide}>{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom: user card, Create Post, footer */}
          <div className="shrink-0 px-4 pb-2">
            <div className="border-t border-line pt-4">
              <div
                className={`flex items-center gap-3 px-1 ${
                  collapsed ? "flex-col gap-2 px-0" : ""
                }`}
              >
                <Avatar user={me} className="h-11 w-11" />

                <div className={`min-w-0 flex-1 ${hide}`}>
                  <p className="truncate text-sm font-semibold text-ink">
                    {me?.name ?? "..."}
                  </p>
                  {me?.username && (
                    <p className="truncate text-xs text-muted">@{me.username}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Logout"
                  title="Logout"
                  className="rounded-lg p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger focus:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCreatePost}
              title={collapsed ? "Create Post" : undefined}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-base font-semibold text-on-accent shadow-lg shadow-ink/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent bg-accent hover:bg-accent-strong"
            >
              <Plus className="h-5 w-5" />
              <span className={hide}>Create Post</span>
            </button>

            <p className={`pb-3 pt-5 text-center text-xs text-accent ${hide}`}>
              More Friends <span className="mx-1">•</span> More Moments
            </p>
          </div>
        </div>

        {/* Handle in the middle of the edge: shrink / expand */}
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute left-[calc(100%-1px)] top-1/2 z-40 flex h-14 w-5 -translate-y-1/2 items-center justify-center rounded-r-xl border border-l-0 border-line bg-surface text-muted transition-colors hover:bg-surface hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronLeft
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </aside>

      {/* ---------- Mobile: bottom tab bar ---------- */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/90 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch justify-around">
          {items.map(({ label, to, Icon }) => (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
                    on(to, isActive) ? "text-accent" : "text-muted active:text-ink-2"
                  }`
                }
              >
                <Icon className="h-[22px] w-[22px]" />
                {label}
              </NavLink>
            </li>
          ))}
          <li className="flex-1">
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted transition-colors active:text-danger"
            >
              <LogOut className="h-[22px] w-[22px]" />
              Logout
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
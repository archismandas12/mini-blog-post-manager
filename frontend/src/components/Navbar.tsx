/**
 * Navbar.tsx - Top navigation bar with app title and dark-mode toggle.
 *
 * Uses a gradient background and a simple sun/moon icon button to
 * switch between light and dark themes.
 */

interface NavbarProps {
  dark: boolean;
  onToggleDark: () => void;
}

export default function Navbar({ dark, onToggleDark }: NavbarProps) {
  return (
    <nav
      className={`
        sticky top-0 z-50 w-full backdrop-blur-md
        ${dark ? "bg-gray-900/80 border-b border-gray-700/50" : "bg-white/80 border-b border-gray-200/50"}
        transition-colors duration-300
      `}
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        {/* App title */}
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
          <span
            className={`
              bg-gradient-to-r
              ${dark ? "from-indigo-400 to-cyan-400" : "from-indigo-600 to-cyan-500"}
              bg-clip-text text-transparent
            `}
          >
            ✍️ Mini Blog Manager
          </span>
        </h1>

        {/* Dark mode toggle */}
        <button
          onClick={onToggleDark}
          aria-label="Toggle dark mode"
          className={`
            flex h-10 w-10 items-center justify-center rounded-full
            transition-all duration-300
            ${
              dark
                ? "bg-gray-700 text-yellow-300 hover:bg-gray-600 hover:shadow-lg hover:shadow-yellow-300/20"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-lg hover:shadow-indigo-500/20"
            }
          `}
        >
          {dark ? (
            /* Sun icon */
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            /* Moon icon */
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}

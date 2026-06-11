/**
 * Loader.tsx - Full-width spinner shown while data is being fetched.
 *
 * Renders a pulsing animated circle with a subtle glow effect.
 */

interface LoaderProps {
  dark: boolean;
}

export default function Loader({ dark }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20" role="status">
      {/* Spinning ring */}
      <div
        className={`
          h-12 w-12 animate-spin rounded-full border-4 border-t-transparent
          ${dark ? "border-indigo-400" : "border-indigo-600"}
        `}
      />
      <p
        className={`
          mt-4 text-sm font-medium animate-pulse
          ${dark ? "text-gray-400" : "text-gray-500"}
        `}
      >
        Loading posts…
      </p>
    </div>
  );
}

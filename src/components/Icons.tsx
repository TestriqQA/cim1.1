import React from "react";

export const TwitterX = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
);

// Filled one-colour brand marks (30 Nov 2026). lucide's Facebook, Linkedin and
// Youtube are hollow outline drawings, not the real logos. Each mark below is
// the brand's own one-colour logo: the inner shape ("f", "in", play triangle)
// is cut out, so the background colour shows through, as in the official
// reversed versions.
export const FacebookLogo = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
);

export const LinkedInLogo = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

export const YouTubeLogo = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
);

// Instagram's glyph in its official proportions: a rounded-square frame,
// a ring and a dot near the top-right corner, all 2.16 units thick.
export const InstagramLogo = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.16} className={className} style={style} xmlns="http://www.w3.org/2000/svg">
        <rect x="1.08" y="1.08" width="21.84" height="21.84" rx="5.95" />
        <circle cx="12" cy="12" r="5.08" />
        <circle cx="18.39" cy="5.58" r="1.44" fill="currentColor" stroke="none" />
    </svg>
);

export const Android = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M17.523 15.3414C17.523 16.7997 16.3314 17.9912 14.8732 17.9912C13.4149 17.9912 12.2234 16.7997 12.2234 15.3414C12.2234 13.8832 13.4149 12.6917 14.8732 12.6917C16.3314 12.6917 17.523 13.8832 17.523 15.3414ZM6.95395 15.3414C6.95395 16.7997 5.7624 17.9912 4.30416 17.9912C2.84592 17.9912 1.65437 16.7997 1.65437 15.3414C1.65437 13.8832 2.84592 12.6917 4.30416 12.6917C5.7624 12.6917 6.95395 13.8832 6.95395 15.3414Z" opacity="0" />
        <path d="M16.6083 4.41727L18.4285 1.26425C18.5301 1.08861 18.4716 0.864757 18.2959 0.763172C18.1171 0.660601 17.8967 0.720239 17.7951 0.895877L15.9525 4.08823C13.9189 3.16104 11.6094 3.16104 9.57582 4.08823L7.7332 0.895877C7.63261 0.719246 7.40875 0.660601 7.23311 0.763172C7.05747 0.864757 6.99784 1.08861 7.10041 1.26425L8.92053 4.41727C4.7863 6.6666 2.11218 10.7853 1.93335 15.422H21.5956C21.4178 10.7853 18.7426 6.6666 14.6084 4.41727H16.6083ZM5.98705 11.232C5.25301 11.232 4.65939 10.6384 4.65939 9.90432C4.65939 9.17028 5.25301 8.57666 5.98705 8.57666C6.72109 8.57666 7.31471 9.17028 7.31471 9.90432C7.31471 10.6384 6.72109 11.232 5.98705 11.232ZM17.5419 11.232C16.8079 11.232 16.2142 10.6384 16.2142 9.90432C16.2142 9.17028 16.8079 8.57666 17.5419 8.57666C18.2759 8.57666 18.8696 9.17028 18.8696 9.90432C18.8696 10.6384 18.2759 11.232 17.5419 11.232Z" />
    </svg>
);

export const Apple = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.55-1.48 3.3-1.62 3.46-1.54.29 1.66-3.14 2.97-3.46 1.54z" />
    </svg>
);

export const ReactLogo = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        fill="none"
        className={className}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
    </svg>
);

export const Huawei = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        style={style}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M10.88 4.632C10.88 2.508 12 0 12 0s1.119 2.508 1.119 4.632c0 2.124-1.12 4.045-1.12 4.045s-1.12-1.92-1.12-4.045zM2.87 18.064c-1.84 1.061-2.87 3.279-2.87 3.279s2.435.412 4.275-.649C6.115 19.633 6.678 17.5 6.678 17.5s-1.968-.497-3.808.564zm1.531-9.985C2.56 9.141 0.44 9.124 0.44 9.124s1.393 2.059 3.233 3.12c1.84 1.061 3.58 1.354 3.58 1.354s0.654-1.942-1.137-4.067c-0.291-0.345-0.846-0.893-1.715-1.452zm7.478 6.57c-2.438.406-4.664.846-5.83.652-1.165-.195-2.071-.85-2.071-.85s1.248-2.228 3.687-2.634c2.439-.407 5.093.076 5.093.076s-0.88 2.35-0.88 2.756zm5.839 2.213c-1.84 1.061-2.836 3.116-2.836 3.116s2.329 1.054 4.169-.008c1.84-1.061 2.949-3.442 2.949-3.442s-2.441-.728-4.282.334zM19.349 7.749c-1.79-2.125-1.138-4.068-1.138-4.068s1.74-.293 3.58.769c1.84 1.061 2.21 3.12 2.21 3.12s-2.862.179-4.652.179zm-4.305 6.9c1.996-0.337 4.545-0.82 5.567-0.65 1.021.17 1.956.88 1.956.88s-1.156 2.062-3.152 2.4c-1.995.337-4.167-.184-4.167-.184s-0.204-2.446-0.204-2.446z" />
    </svg>
);

export const Pinterest = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} xmlns="http://www.w3.org/2000/svg">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.399.165-1.495-.69-2.433-2.864-2.433-4.624 0-3.77 2.748-7.229 7.951-7.229 4.173 0 7.41 2.967 7.41 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.62 0 12.017 0z" />
    </svg>
);

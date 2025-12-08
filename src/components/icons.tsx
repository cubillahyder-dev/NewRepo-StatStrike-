import type { SVGProps } from 'react';

export function StatStrikeLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.7 9.9a4.1 4.1 0 1 0-5.4 5.4" />
      <path d="M12 12L7.9 7.9" />
      <path d="M14.1 7.9 12 10" />
      <path d="M16.1 9.9l-2-2" />
      <path d="M9.9 16.1l-2-2" />
      <path d="M8.4 12.6a2 2 0 1 0-2.8-2.8" />
      <path d="M12.6 15.6a2 2 0 1 0-2.8-2.8" />
      <path d="M15.6 15.6a2 2.01 2.01 0 1 0-2.8-2.8" />
      <path d="M15.6 12.6a2 2 0 1 0-2.8-2.8" />
      <path d="M4 16.2A10 10 0 1 0 7.8 4" />
    </svg>
  );
}

export function FistIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="M10 10 L20 20" />
        </svg>
    )
}

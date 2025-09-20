import React from 'react';

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 200 50" xmlns="http://www.w3.org/2000/svg">
    <style>
      {`.logo-text { font-family: "PT Sans", sans-serif; font-weight: 700; font-size: 38px; fill: hsl(var(--foreground)); } .logo-accent { fill: #5D9CEC; }`}
    </style>
    <text x="10" y="38" className="logo-text">
      Vol<tspan className="logo-accent">Conn</tspan>
    </text>
  </svg>
);

export const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Google</title>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.96-4.96 1.96-3.97 0-7.2-3.22-7.2-7.2s3.23-7.2 7.2-7.2c2.25 0 3.63.89 4.48 1.68l2.52-2.52C17.96 2.04 15.46 1 12.48 1 5.88 1 1 5.91 1 12.51s4.88 11.5 11.48 11.5c3.22 0 5.86-1.08 7.84-3.08 2.05-2.05 2.62-5.02 2.62-8.36v-1.63h-9.9z" fill="currentColor"/>
    </svg>
  );

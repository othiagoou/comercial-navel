import React, { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind class merging
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
  speed?: number;
}

export function Marquee({
  children,
  pauseOnHover = false,
  direction = "left",
  speed = 30,
  className,
  ...props
}: MarqueeProps) {
  return (
    <div 
      className={cn(
        "w-full overflow-hidden z-10",
        className
      )} 
      {...props}
    >
      <div className="relative flex w-full overflow-hidden py-5">
        <div 
          className={cn(
            "flex w-max min-w-full shrink-0 items-center justify-around gap-8 animate-marquee",
            pauseOnHover && "hover:[animation-play-state:paused]",
            direction === "right" && "animate-marquee-reverse"
          )}
          style={{ "--duration": `${speed}s` } as React.CSSProperties}
        >
          {children}
          {children}
        </div>
      </div>
    </div>
  )
}

// Componente de Logo Individual para gerenciar estado de erro
const ClientLogo = ({ name, image }: { name: string, image: string }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center justify-center mx-8 min-w-[120px] h-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
      {!imgError ? (
        <img
          src={image}
          alt={name}
          className="h-12 md:h-16 w-auto object-contain mix-blend-multiply"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-xl font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">
          {name}
        </span>
      )}
    </div>
  );
};

const logos = [
  { id: '1', name: 'EMPRESA 01', image: 'https://logo.clearbit.com/deere.com' },
  { id: '2', name: 'EMPRESA 02', image: 'https://logo.clearbit.com/masseyferguson.com' },
  { id: '3', name: 'EMPRESA 03', image: 'https://logo.clearbit.com/valtra.com' },
  { id: '4', name: 'EMPRESA 04', image: 'https://logo.clearbit.com/newholland.com' },
  { id: '5', name: 'EMPRESA 05', image: 'https://logo.clearbit.com/caseih.com' },
  { id: '6', name: 'EMPRESA 06', image: 'https://logo.clearbit.com/scania.com' },
  { id: '7', name: 'EMPRESA 07', image: 'https://logo.clearbit.com/volvo.com' },
  { id: '8', name: 'EMPRESA 08', image: 'https://logo.clearbit.com/caterpillar.com' },
  { id: '9', name: 'EMPRESA 09', image: 'https://logo.clearbit.com/stihl.com' },
  { id: '10', name: 'EMPRESA 10', image: 'https://logo.clearbit.com/jacto.com.br' },
];

const Clients: React.FC = () => {
  return (
    <section className="py-16 bg-white border-b border-gray-100 overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-6">
        <h2 className="text-xl md:text-2xl font-heading font-bold text-brand-gray uppercase tracking-widest">
          Clientes e Parceiros
        </h2>
      </div>
      
      <Marquee speed={40} pauseOnHover className="mt-4 pointer-events-auto">
        {logos.map((logo) => (
          <ClientLogo key={logo.id} name={logo.name} image={logo.image} />
        ))}
      </Marquee>
    </section>
  );
};

export default Clients;
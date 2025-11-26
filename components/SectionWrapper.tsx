import React, { useEffect, useRef } from 'react';

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  tip: string;
  onVisible: (tip: string) => void;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, className = "", children, tip, onVisible }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onVisible(tip);
        }
      },
      { threshold: 0.2, rootMargin: "-10% 0px -40% 0px" } // Trigger when section is nicely in view
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [tip, onVisible]);

  return (
    <section id={id} ref={sectionRef} className={`py-16 md:py-24 relative ${className}`}>
      {children}
    </section>
  );
};

export default SectionWrapper;
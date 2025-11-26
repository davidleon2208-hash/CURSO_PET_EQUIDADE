export interface Module {
  id: number;
  title: string;
  hours: string;
  responsible: string;
  topics: string[];
}

export interface SectionProps {
  id: string;
  onVisible?: (message: string) => void;
}

export interface TeamMember {
  name: string;
  role: string;
}

// types/teamCard.ts
import { StaticImageData } from 'next/image';

export interface TeamCardProps {
  name: string;
  program: string;
  college: string;
  role: string;
  imageSrc: StaticImageData | string;
  altText?: string;
  email: string;
}

// types/storyCard.ts
import { StaticImageData } from 'next/image';

export interface StoryCardProps {
  title: string;
  description: string;
  imageSrc: string | StaticImageData; // <-- allow string OR StaticImageData
  altText?: string;
}

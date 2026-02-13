export interface TextPair {
  subtext: string;
  textTitle: string;
}

export interface Image {
  alt: string;
  url: string;
}

export interface PressBarProps {
  /** Adds the given classes to the component. */
  className?: string;
  images?: Image[];
  imagesHeading: string;
  textPairHeading: string;
  textPairs?: TextPair[];
}

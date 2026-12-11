export interface Banner {
  image: string;
  mobileImage: string;
  heading: string;
  text: string;
  cta: string;
  href: string;
  slideBackground: string;
  slideFontColour: string;
  slideAlpha: string;
  slideActionBackground: string;
  slideActionFontColour: string;
  headingStyle: "block" | "lines";
  textPosition: "left" | "center" | "right";
}

export interface ProductCard {
  title?: string;
  price: number;
  prodImages: {
    medium?: string;
  }[];
}

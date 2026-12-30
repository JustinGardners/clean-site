import type { CardProps, CardClasses } from '#layers/base/app/types'
import type { EmblaOptionsType } from "embla-carousel";
import type { ClassValue } from "clsx";
import { itemWithInfoClasses, frameworkSpacing, sectionSpacing, sectionGapName, heroClasses, pdpLayoutVariations, heroVariants, emblaPlugins } from '~/types/tokens'

export type FrameworkSpacing = (typeof frameworkSpacing)[number];
export type SectionSpacing = (typeof sectionSpacing)[number];
export type SectionGapName = typeof sectionGapName;
export type SectionGapClass =
    | SectionGapName
    | `${SectionGapName}-${Exclude<SectionSpacing, 'default'>}`;  

export type ImagePropsClasses = {
    card?: ClassValue;
    picture?: ClassValue;
    link?: ClassValue;
    body?: ClassValue;
    caption?: ClassValue;
    title?: ClassValue;
}

export type CardImageProps = Pick<CardProps, 'picture' | 'shadow'> & {
    link?: string;
    title?: string;
    classes?: ImagePropsClasses;
    bordered?: boolean;
    roundedImage?: 'none' | 'sm' | 'md' | 'lg' | 'full' | 'default';
};

export type HeroVariant = (typeof heroVariants)[number];
export type HeroConfig = Partial<Pick<CardProps, 'classes' | 'config'>> 
export type HeroContent = Partial<Pick<CardProps, 'title' | 'picture' | 'subtitle' | 'ctas'>>;
export type HeroProps = HeroConfig & HeroContent & {
    variant?: HeroVariant;
};

export type ImageWithInfoPropsNewClasses = (typeof itemWithInfoClasses)
export type HeroPropsClasses = (typeof heroClasses)

export type ImageWithInfoPropsNewClassesRecord = Partial<Record<keyof Omit<ImageWithInfoPropsNewClasses, 'card' | 'picture'>, ClassValue>>

export type ImageWithInfoPropsClasses = Partial<CardClasses> & ImageWithInfoPropsNewClassesRecord
export type ImageWithInfoClassMap = Partial<Record<keyof ImageWithInfoPropsClasses, ClassValue>>
export type ImageWithInfoResolvedClasses = Partial<Record<keyof ImageWithInfoPropsClasses, string>>

export type ImageWithInfoProps = Pick<CardProps, 'tagline' | 'subtitle' | 'config' | 'ctas' | 'shadow'> & CardImageProps & {
    title: string;
    link?: string;
    author?: string;
    format?: string;
    price?: {
        rrp?: {
            label?: string;
            value: string;
        }
        sale?: {
            label?: string;
            value: string;
        }
    }
    classes?: ImageWithInfoPropsClasses;
    ctaCover?: boolean;
}

export type BasketItem = {
  productId: number;
  quantity: number;
  price: number;
};

export type DeliverySection = {
    title: string;
    firstName: string;
    lastName: string;
    address: string;
    addressTwo?: string;
    townCity: string;
    county: string;
    postcode: string;
    country: string;
    phone: string;
    isGift: boolean;
};

export type CheckoutStep = 'delivery' | 'deliveryMethod' | 'payment';

export type Checkout = {
    delivery: DeliverySection;
    deliveryMethod?: {
        method: string;
    };
    payment?: {
        cardNumber: string;
        expiryDate: string;
        cvv: string;
    };
}

export type PdpLayoutVariation = (typeof pdpLayoutVariations)[number];

export type CarouselPointerTypeUnion = 'pointer' | 'coarse' | 'both' | false;

export type CarouselControls = {
    markers?: CarouselPointerTypeUnion;
    buttons?: CarouselPointerTypeUnion;
}

export type CarouselProps = CarouselControls & Partial<Pick<LayoutGridProps, 'columns'>> & {
    id?: string;
    slides?: Array<any>;
    buttonPosition?: 'inline-start-block-end';
    emblaFallback?: boolean;
    unwrapped?: boolean;
    classes?: {
        carousel?: ClassValue;
        slide?: ClassValue;
    }    
}

export type EmblaPluginsOptions = (typeof emblaPlugins)[number];
export type EmblaPlugins = Array<EmblaPluginsOptions>

export type EmblaOptionsTypeExtended = EmblaOptionsType & CarouselControls & {
  plugins?: EmblaPlugins;
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
}; 

export type EmblaProps = {
  slides?: unknown[];
  options?: EmblaOptionsTypeExtended;
  buttonPosition?: 'inline-start-block-end' | 'inline-between-block-center';
};

export type LayoutGridProps = {
    type?: 'grid' | 'flex',
    columns?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12,
    columnGap?: FrameworkSpacing,
    minColumnWidth?: '5' | '10' | '15' | '20' | '25' | number;
    minColumnWidthUnit?: 'px' | 'ch' | 'rem' | 'em' | 'vw';
    autoRepeat?: 'fit' | 'fill';
    carousel?: 'css' | 'embla' | false;
    carouselOptions?: EmblaOptionsTypeExtended | CarouselProps;
}  
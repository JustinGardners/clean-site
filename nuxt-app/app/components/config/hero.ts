import type { HeroProps } from "~/types";

export const fixedRowCentered = {
    classes: {
      pictureImage: 'tw:mix-blend-luminosity tw:mx-auto tw:w-auto',
      body: 'tw:mx-[var(--wrapper-inline)]'
    },       
    config: {
      surface: 'light',
      backdrop: false,
      fixedLayout: 'row',
      directionLayout: {
        row: {
          justifyContent: 'center',
          textAlign: 'center'
        },
      },
      title: {
        size: 'display-lg',
      },
    }     
} satisfies HeroProps;

export const overlay = {
    config: {
      showConfig: false,
      backdrop: false,
      showAllSlots: false,
      fixedLayout: 'overlay',
      directionLayout: {
        col: {
          backdropDirection: 'to-left',
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
      title: {
        size: 'display-lg',
      },
    }       
} satisfies HeroProps;

export const contentImage = {
    classes: {
      body: 'tw:@card-column:ml-[var(--wrapper-inline)]'
    },    
    config: {
      showConfig: false,
      backdrop: true,
      showAllSlots: false,      
      directionLayout: {
        col: {
          backdropDirection: 'to-right',
          backdropAnchorToPicture: true,
          reverseOrder: true,
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
    }      
} satisfies HeroProps;

export const imageContent = {
    config: {
      showConfig: false,
      backdrop: true,
      showAllSlots: false,
      directionLayout: {
        col: {
          backdropDirection: 'to-left',
          backdropAnchorToPicture: true,
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
      title: {
        size: 'display-lg',
      },
    }     
} satisfies HeroProps;
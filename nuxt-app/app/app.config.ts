import type { CardConfig } from '#layers/base/app/types'
import { fixedRowCentered, overlay, contentImage, imageContent } from '~/components/config/hero'

export default defineAppConfig({
  tailwind: {
    prefix: 'tw'
  },  
  gardners: {
    theme: {
      components: {
        hero: {
          types: {
            default: {            
              config: {
                title: {
                  size: 'display-sm'
                },
                fluid: true,
                mergeConfig: true,
                surface: 'dark',
                directionLayout: {
                  col: {
                    alignItems: 'center'
                  }
                },
                backdrop: true
              } satisfies CardConfig
            },
            fixedRowCentered,
            overlay,
            contentImage,
            imageContent
          }
        },
        button: {
          types: {
            default: {
              classes: {
                base: 'btn',
                icon: 'btn__icon',
                text: 'btn__text',
              },
              config: {
                classModifierPattern: '-'
              }
            },
          },
        },
      },
    },
  },
})
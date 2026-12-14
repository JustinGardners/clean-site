<script setup lang="ts">
import { heroClasses } from '~/types/tokens'
import type { HeroProps } from '~/types'
import type { CardClasses } from '#layers/base/app/types'

const { tokens } = useSiteTokens();

const props = withDefaults(defineProps<HeroProps>(), {
    picture: () => ({ src: './storefront-hero.jpg' }),
    classes: () => ({
        card: 'tw:border-b-1 tw:border-b-[var(--field-border-color)]'
    }),
    config: () => ({
        showConfig: false
    })
})

const { finalConfig, defaultAndPropClasses } = useComponentConfig<CardClasses, NonNullable<HeroProps['config']>>({
    componentName: 'hero',
    propConfig: () => {
        if(props.variant) {
            if (props.variant === 'fixedRowCentered') {
                /// merging regardless of mergeProps props
                return {...props.config, ...tokens.value.theme.components.hero.types.fixedRowCentered.config}
            }
            if (props.variant === 'contentImage') {
                return { ...props.config, ...tokens.value.theme.components.hero.types.contentImage.config }
            }
            if (props.variant === 'overlay') {
                return { ...props.config, ...tokens.value.theme.components.hero.types.overlay.config }
            }
        } else {
            return props.config
        }
    },
    propClasses: () => {
        if(props.variant) {
            if (props.variant === 'fixedRowCentered') {
                return { ...props.classes, ...tokens.value.theme.components.hero.types.fixedRowCentered.classes }
            }
            if (props.variant === 'contentImage') {
                return { ...props.classes, ...tokens.value.theme.components.hero.types.contentImage.classes }
            }
            if (props.variant === 'overlay') {
                return { ...props.classes, ...tokens.value.theme.components.hero.types.overlay.classes }
            }
        } else {
            return props.classes || {}
        }
    }
})

const computedClasses = computed<HeroProps['classes']>(() => (
    // componentClassMerge(props.classes || {}, heroClasses) as HeroProps['classes']
    componentClassMerge(defaultAndPropClasses.value || {}, heroClasses) as HeroProps['classes']
))

const excludeProps = ({ classes, ...rest }: HeroProps) => rest

</script>

<template>
    <div class="tw:@container">
        <Card v-bind="excludeProps(props)" :classes="computedClasses" :config="finalConfig" />
    </div>
</template>

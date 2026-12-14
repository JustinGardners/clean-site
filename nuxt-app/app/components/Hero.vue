<script setup lang="ts">
import { heroClasses, heroVariants } from '~/types/tokens'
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
        if(props.variant && heroVariants.includes(props.variant)) {
            return { ...props.config, ...tokens.value.theme.components.hero.types[props.variant].config }
        } else {
            return props.config
        }
    },
    propClasses: () => {
        if(props.variant && heroVariants.includes(props.variant)) {
            return { ...props.classes, ...tokens.value.theme.components.hero.types[props.variant].classes }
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

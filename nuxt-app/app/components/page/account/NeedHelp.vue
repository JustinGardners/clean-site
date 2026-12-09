<template>
<div class="c-need-help flow tw:p-lg tw:rounded-[var(--radius)] tw:bg-grey-10 tw:@container">
<Heading>Need Help?</Heading>
<!-- <div class="tw:flex tw:gap-layout-gap tw:*:flex-1 tw:items-start"> -->
   <div class="c-need-help_buttons flex-layout-grid tw:[--layout-column-min:20ch]">
    <template v-for="button in ['Contact Us', 'Returns', 'FAQs', 'Delivery Information']" :key="button">
        <!--- First 2 classes are bugs - Invesitage ---> 
        <Button :classes="{
            'base': 'tw:[--base-btn-theme:var(--base-primary)] btn-inverted tw:fluid tw:fluid-max-sm tw:fluid-min-xs tw:px-0'
        }">{{ button }}</Button>
    </template>
</div>
</div>
</template>
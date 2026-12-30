<script setup lang="ts">

import useColumns from '~/composables/useColumns'

const { getColumn, getColumnCount, getColumnMin, getEmblaSlideWidth, getColumns } = useColumns()

const columnData = getColumns()

</script>

<template>
 <pre>{{ columnData }}</pre>
 <pre>{{ getColumn(1) }}</pre>
 <pre>{{ getColumnCount(2) }}</pre>
 <pre>{{ getColumnMin(2) }}</pre>
 <pre>{{ getEmblaSlideWidth(2) }}</pre>
</template>    

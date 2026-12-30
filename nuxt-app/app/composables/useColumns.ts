import { reactive } from 'vue'

export type ColumnConfig = Record<'column-count' | 'column-min' | 'embla-slide-width', string>

export type ColumnType = keyof ColumnConfig

export type ColumnsMap = Map<number, ColumnConfig>

export default function useColumns() {
    // Your composable logic here
    const columns = reactive(new Map<number, ColumnConfig>() as ColumnsMap)

    columns.set(1, {
        'column-count': 'tw:column-count-1',
        'column-min': 'tw:[--layout-column-min:100%]',
        'embla-slide-width': ''
    })
    columns.set(2, {
        'column-count': 'tw:column-count-2',
        'column-min': 'tw:[--layout-column-min:50%]',
        'embla-slide-width': ''
    })
    columns.set(3, {
        'column-count': 'tw:column-count-3',
        'column-min': 'tw:[--layout-column-min:33.3333%]',
        'embla-slide-width': ''
    })
    columns.set(4, {
        'column-count': 'tw:@xl:column-count-4',
        'column-min': 'tw:[--layout-column-min:25%]',
        'embla-slide-width': ''
    })
    columns.set(5, {
        'column-count': 'tw:@xl:column-count-5',
        'column-min': 'tw:[--layout-column-min:20%]',
        'embla-slide-width': ''
    })
    columns.set(6, {
        'column-count': 'tw:column-count-3 tw:@md:column-count-4 tw:@2xl:column-count-6',
        'column-min': 'tw:[--layout-column-min:calc(33.3333%-var(--layout-gap))] tw:@md:[--layout-column-min:calc(25%-var(--layout-gap))] tw:@2xl:[--layout-column-min:calc(16.666667%-var(--layout-gap))]',
        'embla-slide-width': ''
    })
    columns.set(7, {
        'column-count': 'tw:column-count-3 tw:@2xl:column-count-7',
        'column-min': 'tw:[--layout-column-min:14.2857%]',
        'embla-slide-width': ''
    })
    columns.set(8, {
        'column-count': 'tw:column-count-3 tw:@md:column-count-4 tw:@2xl:column-count-6 tw:@5xl:column-count-8',
        'column-min': 'tw:[--layout-column-min:calc(33.3333%-var(--layout-gap))] tw:@md:[--layout-column-min:calc(25%-var(--layout-gap))] tw:@2xl:[--layout-column-min:calc(16.666667%-var(--layout-gap))] tw:@4xl:[--layout-column-min:calc(12.5%-var(--layout-gap))]',
        'embla-slide-width': 'tw:[--embla-slide-width:33.3333%] tw:@md:[--embla-slide-width:25%] tw:@2xl:[--embla-slide-width:16.666%] tw:@4xl:[--embla-slide-width:12.5%]'
    })
    columns.set(9, {
        'column-count': 'tw:@3xl:column-count-9',
        'column-min': 'tw:[--layout-column-min:11.1111%]',
        'embla-slide-width': ''
    })
    columns.set(10, {
        'column-count': 'tw:@3xl:column-count-10',
        'column-min': 'tw:[--layout-column-min:10%]',
        'embla-slide-width': ''
    })
    columns.set(11, {
        'column-count': 'tw:@3xl:column-count-11',
        'column-min': 'tw:[--layout-column-min:9.0909%]',
        'embla-slide-width': ''
    })
    columns.set(12, {
        'column-count': 'tw:@3xl:column-count-12',
        'column-min': 'tw:[--layout-column-min:8.3333%]',
        'embla-slide-width': ''
    })

    const getColumn = (count: number) => columns.get(count) || null

    const getColumnCount = (count: number) => columns.get(count)?.['column-count'] || null

    const getColumnMin = (count: number) => columns.get(count)?.['column-min'] || null

    const getEmblaSlideWidth = (count: number) => columns.get(count)?.['embla-slide-width'] || null

    function getColumns(type: ColumnType): { key: number; value: string }[]
    function getColumns(): { key: number; value: ColumnConfig }[]
    function getColumns(type: ColumnType | undefined): { key: number; value: string | ColumnConfig }[]
    function getColumns(type?: ColumnType) {
        return Array.from(columns, ([key, value]) => ({
            key,
            value: type ? value[type] : value
        }))
    }

    return {
        getColumn,
        getEmblaSlideWidth,
        getColumnCount,
        getColumnMin,
        getColumns
    }
}
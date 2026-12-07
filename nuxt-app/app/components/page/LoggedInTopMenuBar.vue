<script setup lang="ts">

const { username } = defineProps<{ username: string }>();

const menuItems = [
    { href: '/account', label: 'Orders' },
    { href: '/stores', label: 'Stores' },
    { href: '/help', label: 'Help' },
    { href: '/logout', label: 'Logout' }
];

</script>

<template>
    <div class="c-logged-in-top-menubar">
        <div>Hi, <strong>{{ username }}</strong></div>
        <menu>
                <ul>
                    <li v-for="item in menuItems" :key="item.href">
                        <a :href="item.href" class="tw:px-xs">{{ item.label }}</a>
                    </li>
                </ul>
        </menu>
    </div>
</template>
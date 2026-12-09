<script setup lang="ts">

const menuItems = [
    {
        title: "Orders and Library",
        items: [
            { href: "/account", icon: "bx:package", label: "Account overview" },
            { href: "/account/orderhistory", icon: "bx:package", label: "Orders" },
            { href: "/account/ebooklibrary", icon: "bx:package", label: "eBook library" },
            { href: "/account/eaudiobooklibrary", icon: "bx:package", label: "eAudiobook library" }
        ]
    },
    {
        title: "Details",
        items: [
            { href: "/account/personaldetails", icon: "bx:package", label: "Personal Details" },
            { href: "#", icon: "bx:package", label: "Email Details" },
            { href: "/account/addressbook/", icon: "bx:package", label: "Addresses" },
            { href: "/account/changepassword", icon: "bx:package", label: "Change Password" }
        ]
    },
    {
        title: "Browsing",
        items: [
            { href: "/account/wishlist", icon: "bx:package", label: "Wishlist" }
        ]
    },
    {
        title: "Leaving",
        items: [
            { href: "#", icon: "bx:package", label: "Delete account" },
            { href: "/account/logout", icon: "bx:package", label: "Sign out" }
        ]
    }
];

const route = useRoute();

</script>

<template>
    <label for="accountInfo"><span>Menu</span></label>
    <input id="accountInfo" type="checkbox">
    <div class="adminNav__wrapper">
        <template v-for="menu in menuItems" :key="menu.title">
            <h5>{{ menu.title }}</h5>
            <ul>
                <li v-for="item in menu.items" :key="item.label">
                    <NuxtLink :to="item.href" :class="{'active': route.fullPath === item.href, 'tw:pointer-events-none': item.href === '#'}">
                        <Icon :name="item.icon" /><span>{{ item.label }}</span>
                    </NuxtLink>
                </li>
            </ul>
        </template>
    </div>
</template>
<template>
    <div class="myAccountWrap">
        <div class="myAccountContents">
            <div class="myAccountHeader">
                <h2 class="mainHeading">My <span class="hiLight">account</span></h2>
                <div class="accountLanding">
                    <!--<ul class="accountOptions">
      <li class="orderHistory"><a href="/account/orderhistory">Review your order history</a></li>
      <li class="digitalOrderHistory"><a href="/account/ebooklibrary">eBook Order history</a></li>
      <li class="eaudiobookOrderHistory"><a href="/account/eaudiobooklibrary">eAudiobook Order history</a></li>
      <li class="update"><a href="/account/personaldetails">Update your personal details</a></li>
      <li class="password"><a href="/account/changepassword">Change your password</a></li>
   </ul>-->
                    <article class="account-card account-card--order-history">
                        <div>
                            <div class="account-card__icon"></div>
                            <div class="account-card__content">
                                <NuxtLink to="/account/orderhistory">
                                    <h3>Order History</h3>
                                </NuxtLink>
                                <!-- <a href="/account/orderhistory" title="Order History">
                                    <h3>Order History</h3>
                                </a> -->
                                <p>Check your orders, past and present</p>
                            </div>
                        </div>
                    </article>

                    <article class="account-card account-card--address-book">
                        <div>
                            <div class="account-card__icon"></div>
                            <div class="account-card__content">
                                <NuxtLink to="/account/addressbook">
                                    <h3>Address Book</h3>
                                </NuxtLink>
                                <!-- <a href="/account/addressbook/index" title="Address Book">
                                    <h3>Address Book</h3>
                                </a> -->
                                <p>
                                    Add, amend or delete default addresses and for
                                    deliveries.
                                </p>
                            </div>
                        </div>
                    </article>

                    <article class="account-card account-card--change-password">
                        <div>
                            <div class="account-card__icon"></div>
                            <div class="account-card__content">
                                <NuxtLink to="/account/changepassword">
                                    <h3>Change Password</h3>
                                </NuxtLink>
                                <!-- <a href="/account/changepassword" title="Change Password">
                                    <h3>Change Password</h3>
                                </a> -->
                                <p>Update your password</p>
                            </div>
                        </div>
                    </article>

                    <article class="account-card account-card--personal-details">
                        <div>
                            <div class="account-card__icon"></div>
                            <div class="account-card__content">
                                <NuxtLink to="/account/personaldetails">
                                    <h3>Personal Details</h3>
                                </NuxtLink>
                                <!-- <a href="/account/personaldetails" title="Personal Details">
                                    <h3>Personal Details</h3>
                                </a> -->
                                <p>
                                    Update your name, email address and account
                                    settings.
                                </p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
            <div class="myAccountContents">
                <div class="myAccountSection">
                    <ul class="myAccountOptions">


                        <li class="orderHistory"><a href="https://books.telegraph.co.uk/account/orderhistory">Order
                                History</a></li>

                        <li class="digitalOrderHistory"><a
                                href="https://books.telegraph.co.uk/account/ebooklibrary">eBook
                                Library</a></li>

                        <li class="eAudioOrderHistory"><a
                                href="https://books.telegraph.co.uk/account/eaudiobooklibrary">eAudiobook
                                Library</a></li>

                        <li class="update"><a href="https://books.telegraph.co.uk/account/personaldetails">Personal
                                Details</a></li>

                        <li class="address"><a href="https://books.telegraph.co.uk/account/addressbook/index">Address
                                Book</a></li>

                        <li class="password"><a href="https://books.telegraph.co.uk/account/changepassword">Change your
                                Telegraph bookshop password</a></li>

                        <li class="wishlist"><a href="https://books.telegraph.co.uk/account/wishlist">Wishlist</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import MainImage from "~/components/pdp/MainImage.vue";
import ProductAvailibility from "~/components/pdp/ProductAvailibility.vue";
import type { PdpLayoutVariation } from '~/types';

const { addToBasket } = useAddToBasket();

const layoutState = useState('layout', () => 'new');

const route = useRoute();
const contributor = route.params.contributor;
const productName = route.params.productName;

const { data, error } = await useFetch("/api/test-products", {
  method: "GET",
  params: {
    contributor,
    productName,
  },
});

definePageMeta({
  layout: "pdp",
  layoutProps: {
    layout: "new" as PdpLayoutVariation,
  },
});

const badges = computed(() => Object.entries(data.value?.[0]?.product.raw ?? {}).reduce<string[]>((acc, [key, value]) => {
  if (key === "isPreOrder" && value) acc.push("Pre-Order");
  if (key === "isComingSoon" && value) acc.push("Coming Soon");
  if (key === "promotionBadge" && value) acc.push("Limited Edition"); // amend this
  return acc;
}, []))

const productRawData = computed(() => data.value?.[0]?.product.raw);

</script>

<template>
  <!-- <pre>{{ data[0] }}</pre> -->
  <!-- <pre>{{ data[0].product.breadcrumbs }}</pre> -->

  <!-- <h1>Contributor: {{ contributor }}</h1>
    <p>Has productName: {{ productName }}</p> -->
  <article v-if="data && data.length > 0" class="pd-product">      
    <div class="pd-product__wrapper">
      <Breadcrumbs v-if="data && data.length > 0" :items="data[0]?.product.breadcrumbs" />
    <section class="pd-product__column pd-product__column--image flow">
      <MainImage :title="productRawData?.title || ''"
        :image-src="productRawData?.prodImages[0]?.large || ''" />
      <ProductRating v-if="layoutState == 'new'" :rating="productRawData?.starRating || 1" />
      <div class="related-category-pills" v-if="layoutState == 'new'">
        <div class="related-category-pills__wrapper">
          <Heading size="display-xxs" fluid color="primary">Related Categories</Heading>
          <div class="related-category-pills_pills">
            <template v-for="category in ['Classic Cookery Books', 'Cooking with gadgets', 'Celebrity Chefs', 'Budget cooking']" :key="category">
              <Button size="sm">{{ category }}</Button>
              <!-- <a href="#" class="btn btn-sm">{{ category }}</a> -->
            </template>
          </div>
        </div>
      </div>
      <div class="descriptionWrap flow">
        <Heading v-if="productRawData?.storeFrontCatalogueDescription" :size="layoutState == 'new' ? 'display-xs' : 'lg'" fluid color="primary">Description</Heading>
        <div v-html="productRawData?.storeFrontCatalogueDescription" class="flow tw:max-w-prose"></div>
      </div>
    </section>
    <section class="pd-product__column pd-product__column--info flow">
      <div class="infoWrap flow">
        <div class="badges tw:flex tw:gap-x-2xs">
          <div class="badge tw:px-2xs tw:py-3xs tw:inline-flex" data-surface="warning" v-for="label in badges" :key="label">{{ label }}</div>
          <p class="badge product__title--format">{{ data[0]?.product.raw.format }}</p>
        </div>
        
        <Heading :size="layoutState == 'new' ? 'display-lg' : 'display-sm'" fluid color="primary">{{ productRawData?.title }}</Heading>
        <p class="titleAuthorContributor">by <a href="#">{{
          productRawData?.contributor }}</a></p>
        <ProductRating v-if="layoutState != 'new'" :rating="productRawData?.starRating || 1" />
        <p class="product__title--series">{{ productRawData?.series }}</p>
        <!-- <p class="product__title--format">{{ data[0]?.product.raw.format }}</p> -->
        <p class="titleAuthorContributor titleAuthorContributor--series" v-if="productRawData?.series">Part of the
          {{ productRawData?.series }} series</p>
         <ProductAvailibility v-if="layoutState != 'new'" :data="data" />
        <p class="product__description">{{ productRawData?.productTypeDescription }}</p>
        <p class="product__sitePrice">£{{ productRawData?.price }}</p>
        <PdpAddToBasketButton v-if="layoutState != 'new'" @add-to-basket="addToBasket(productRawData?.productId || 0, 1, productRawData?.price || 0)" /> 
        <div class="infoWrap__add-wrapper">
          <ProductAvailibility v-if="layoutState == 'new'" :data="data" />
          <PdpAddToBasketButton v-if="layoutState == 'new'" @add-to-basket="addToBasket(productRawData?.productId || 0, 1, productRawData?.price || 0)" /> 
        </div>
      </div>
      <div class="additionalMetaSections flow">
      <div class="additionalInfoWrap flow">
        <Heading size="lg" fluid color="primary">Information</Heading>
        <dl class="flow">
          <dt>Format</dt>
          <dd>{{ productRawData?.format }}</dd>
          <dt>Pages</dt>
          <dd>{{ Math.floor(Math.max(Math.min(Math.random() * 100, 100) * 10)) }}</dd>
          <dt>Publisher</dt>
          <dd>{{ productRawData?.publisher }}</dd>
          <dt>Publication Date</dt>
          <dd>{{ productRawData?.releaseDate ? new Date(productRawData?.releaseDate).toLocaleDateString() :
            "N/A" }}</dd>
          <dt>Category</dt>
          <dd v-for="category in productRawData?.bic2Codes" :key="category.code"><a :href="category.code">{{
            category.description }}</a></dd>
          <dt>ISBN</dt>
          <dd>{{ productRawData?.productCode }}</dd>
        </dl>
      </div>
      <div class="otherFormatsWrap flow tw:[--details-inline-size:100%] tw:@container"
        v-if="productRawData?.isAlternativeFormatsEnabled && productRawData?.alternativeFormats?.length > 0">
        <Heading size="lg" fluid color="primary" class="product__title--format-alt">Other formats available</Heading>
        <div class="tw:*:not-first:border-t tw:*:border-t-[var(--field-border-color)]">
          <template v-for="(format, index) in productRawData?.alternativeFormats" :key="index">
          <Collapse :title="`${format.format} from £${format.price}`" :config="{title: {size: 'sm'}, markerPosition: 'end'}" :classes="{'collapse_title': 'tw:py-[var(--text-frame-y)]'}">
            <template #content>
              <CardsImageWithInfo 
                link="/" :title="format.title" :picture="{
                  src: format.imageLocation,
                }" :price="{
            rrp: {
              value: `£${format.price.toString()}`
            }
          }" :ctas="{
            label: 'Add to basket',
            href: '/',
            size: 'sm',
            classes: {
              base: 'btn',
            },
          }" :classes="{
            card: 'tw:[--card-picture-aspect:2/3] tw:flow--1 tw:[--card-left-col:min(90px,max(90px,100%))]',
            picture: 'tw:*:w-[min(90px,max(90px,100%))]',
            pictureImage: 'tw:object-contain tw:object-bottom tw:drop-shadow-lg tw:object-contain',          
            price: 'heading-default fluid tw:text-primary',
            title: 'tw:line-clamp-2',
            ctas: 'tw:flow--cq-lg'
          }" :config="{
                fixedLayout: 'col',
                mergeConfig: true,
                showAllSlots: false,
                ctaCover: false,
                title: {
                  size: 'sm',
                  color: 'primary'
                }
              }" />            
            </template>
          </Collapse>
          </template>        
        </div>

      </div>        
      </div>


    </section>
    </div>

  </article>


  <!-- <pre>{{ data }}</pre> -->
  <!-- <div class="tw:grid tw:grid-cols-6">
          <template v-for="(product, index) in data" :key="index">
            <article>
              <picture>
                <img
                  :src="product.product.raw.prodImages[0]?.large"
                  alt="Product Image"
                />
              </picture>
              <h2>{{ product.product.raw.title }}</h2>
              <p>{{ product.product.raw.productTypeDescription }}</p>
              <p>£{{ product.product.raw.price }}</p>
            </article>
          </template>
        </div> -->

  <div v-else-if="error">
    <p>Error: {{ error }}</p>
  </div>
  <div v-else>
    <p>No product of this name found.</p>
  </div>


</template>

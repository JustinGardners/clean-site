<script setup lang="ts">
import type { HeroProps } from "~/types";

const heroBannerSlides: HeroProps[] = [
  {    
    picture: {
      src: 'https://www.lasgo.com/Content/Images/2026/film/carousel/background/criterion-background-27112026-carousel.jpg',
      source: [
        {
          srcset: '/court-of-thorns.png',
          type: 'image/png',
          media: '(max-width: 600px)',
        },
      ],
    },
    title: "Fantasy Bestsellers",
    subtitle: "Discover Sarah J. Maas and more",
    ctas: {
      label: "Explore",
      href: "/search?category=fantasy"
    },
    classes: {
      pictureImage: 'tw:mix-blend-luminosity tw:mx-auto tw:w-auto',
      body: 'tw:mx-[var(--wrapper-inline)]'
    },       
    config: {
      showConfig: false,
      surface: 'light',
      backdrop: false,
      showAllSlots: false,
      fixedLayout: 'row',
      directionLayout: {
        row: {
          justifyContent: 'center',
          textAlign: 'center'
        },
      },
      title: {
        size: 'display-lg',
      },
    }    
  },     
  {    
    picture: {
      src: 'https://www.lasgo.com/Content/Images/2026/film/carousel/background/criterion-background-27112026-carousel.jpg',
      source: [
        {
          srcset: '/court-of-thorns.png',
          type: 'image/png',
          media: '(max-width: 600px)',
        },
      ],
    },
    title: "Fantasy Bestsellers",
    subtitle: "Discover Sarah J. Maas and more",
    ctas: {
      label: "Explore",
      href: "/search?category=fantasy"
    },
    classes: {
      pictureImage: 'tw:mix-blend-luminosity',
    },       
    config: {
      showConfig: false,
      surface: 'light',
      backdrop: false,
      showAllSlots: false,
      fixedLayout: 'overlay',
      directionLayout: {
        col: {
          backdropDirection: 'to-left',
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
      title: {
        size: 'display-lg',
      },
    }    
  },       
  {
    picture: {
      src: "https://picsum.photos/id/168/1600/500"
    },
    title: "Fantasy Bestsellers",
    subtitle: "Discover Sarah J. Maas and more",
    ctas: {
      label: "Explore",
      href: "/search?category=fantasy"
    },
    classes: {
      pictureImage: 'tw:mix-blend-luminosity',
      body: 'tw:@card-column:ml-[var(--wrapper-inline)]'
    },    
    config: {
      showConfig: false,
      backdrop: true,
      showAllSlots: false,      
      surface: 'secondary',
      directionLayout: {
        col: {
          backdropDirection: 'to-right',
          backdropAnchorToPicture: true,
          reverseOrder: true,
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
      title: {
        size: 'display-lg',
      },
    }    
  },
  {
    picture: {
      src: "https://picsum.photos/id/168/1600/500"
    },
    title: "Fantasy Bestsellers",
    subtitle: "Discover Sarah J. Maas and more",
    ctas: {
      label: "Explore",
      href: "/search?category=fantasy"
    },
    classes: {
      pictureImage: 'tw:mix-blend-luminosity',
    },       
    config: {
      showConfig: false,
      backdrop: true,
      showAllSlots: false,
      directionLayout: {
        col: {
          backdropDirection: 'to-left',
          backdropAnchorToPicture: true,
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
      title: {
        size: 'display-lg',
      },
    }    
  },  
  {    
    picture: {
      src: 'https://www.lasgo.com/Content/Images/2026/film/carousel/background/criterion-background-27112026-carousel.jpg',
      source: [
        {
          srcset: '/court-of-thorns.png',
          type: 'image/png',
          media: '(max-width: 600px)',
        },
      ],
    },
    title: "Fantasy Bestsellers",
    subtitle: "Discover Sarah J. Maas and more",
    ctas: {
      label: "Explore",
      href: "/search?category=fantasy"
    },
    classes: {
      pictureImage: 'tw:mix-blend-luminosity',
    },       
    config: {
      showConfig: false,
      surface: 'light',
      backdrop: true,
      showAllSlots: false,
      directionLayout: {
        col: {
          backdropDirection: 'to-left',
          backdropAnchorToPicture: true,
        },
        row: {
          backdropDirection: 'to-top',
          backdropAnchorToPicture: true,
        },
      },
      title: {
        size: 'display-lg',
      },
    }    
  },    
 
];

// Dummy products with no strict type right now
const popularRightNowProducts = [
  {
    title: "A Thousand Feasts",
    price: 22.99,
    prodImages: [
      {
        medium: "/heated-rivialry.png",
      },
    ],
    prodUrl: "Product/Richard-Osman/The-Impossible-Fortune",
  },
  {
    title: "What's For Dinner? Slow Cooker",
    price: 22.99,
    prodImages: [
      {
        medium: "/birds.png",
      },
    ],
    prodUrl: "Product/Richard-Osman/The-Impossible-Fortune",
  },
  {
    title: "Pinch of Nom Slow Cooker",
    price: 22.99,
    prodImages: [
      {
        medium: "/court-of-thorns.png",
      },
    ],
    prodUrl: "Product/Richard-Osman/The-Impossible-Fortune",
  },
  {
    title: "What's For Dinner? Slow Cooker",
    price: 22.99,
    prodImages: [
      {
        medium: "/releasing-10.png",
      },
    ],
    prodUrl: "Product/Richard-Osman/The-Impossible-Fortune",
  },
  {
    title: "What's For Dinner? Slow Cooker",
    price: 22.99,
    prodImages: [
      {
        medium: "/salads.png",
      },
    ],
    prodUrl: "Product/Richard-Osman/The-Impossible-Fortune",
  },
  {
    title: "What's For Dinner? Slow Cooker",
    price: 22.99,
    prodImages: [
      {
        medium: "/yesteryear.png",
      },
    ],
    prodUrl: "Product/Richard-Osman/The-Impossible-Fortune",
  },
];

const populateProductArray = (count: number) => {
  const products = [];
  for (let i = 0; i < count; i++) {
    products.push({
      title:
        i < popularRightNowProducts.length
          ? popularRightNowProducts[i]?.title
          : `Product ${i + 1}`,
      price: 22.99,
      prodImages: [
        {
          medium:
            i < popularRightNowProducts.length
              ? popularRightNowProducts[i]?.prodImages[0]?.medium
              : "/heated-rivialry.png",
        },
      ],
    });
  }
  return products;
};

const chunkArray = (array: any[], size: number) => {
  const chunkedArray = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArray.push(array.slice(i, i + size));
  }
  return chunkedArray;
};
</script>

<template>
  <!-- <section class="wrapper tw:bg-primary-0">
    <h2 class="tw:flex tw:text-display-lg">AlpineJS test</h2>
    <div x-data="counter">
      <p
        x-text="count"
        class="tw:text-display-lg tw:aspect-square tw:min-size-[1em] tw:bg-primary tw:text-primary-contrast tw:rounded-full tw:grid tw:place-content-center tw:p-xl tw:max-w-fit tw:aspect-square"
      ></p>
      <button x-on:click="count++">Increment</button>
    </div>
  </section> -->

  <CarouselHeroCarousel :banners="heroBannerSlides" />

  <Block paddingY="xl" :classes="'tw:[--wrapper-padding-min:var(--space-2xl)]'">
    <LayoutGrid
      minColumnWidth="10"
      type="grid"
      :columns="6"
      class="tw:[--card-top-row:100cqi]"
    >
      <CardsCircleImageWithInfo
        :link="'/'"
        title="Crime &amp; Thriller"
        :bordered="true"
        :picture="{
          src: '/heated-rivialry.png',
          source: [
            {
              srcset: '/court-of-thorns.png',
              type: 'image/png',
              media: '(max-width: 600px)',
            },
          ],
        }"
        :classes="{
          card: 'fluid-type-relative',
          body: 'tw:px-0 tw:justify-center',
          picture: 'tw:rounded-full tw:overflow-clip tw:bg-grey-10',
          pictureImage:
            'tw:object-contain tw:-rotate-22 tw:translate-y-[3rem] tw:translate-x-[1rem] tw:rounded-none tw:drop-shadow-2xl',
          caption: 'tw:*:text-primary',
        }"
        :config="{
          showAllSlots: false,
          title: {
            fluid: true,
            size: 'default',
          },
        }"
      />
      <CardsCircleImageWithInfo
        :link="'/'"
        title="Mystery &amp; Suspense"
        :bordered="true"
        :picture="{
          src: '/heated-rivialry.png',
        }"
        :classes="{
          card: 'fluid-type-relative',
          body: 'tw:px-0 tw:justify-center',
          picture: 'tw:rounded-full tw:overflow-clip tw:bg-grey-10',
          pictureImage:
            'tw:object-contain tw:-rotate-22 tw:translate-y-[3rem] tw:translate-x-[1rem] tw:rounded-none tw:drop-shadow-2xl',
          caption: 'tw:*:text-primary',
        }"
        :config="{
          showAllSlots: false,
          title: {
            fluid: true,
            size: 'default',
          },
        }"
      />
      <CardsCircleImageWithInfo
        :link="'/'"
        title="Psychological Thriller"
        :bordered="true"
        :picture="{
          src: '/heated-rivialry.png',
        }"
        :classes="{
          card: 'fluid-type-relative',
          body: 'tw:px-0 tw:justify-center',
          picture: 'tw:rounded-full tw:overflow-clip tw:bg-grey-10',
          pictureImage:
            'tw:object-contain tw:-rotate-22 tw:translate-y-[3rem] tw:translate-x-[1rem] tw:rounded-none tw:drop-shadow-2xl',
          caption: 'tw:*:text-primary',
        }"
        :config="{
          showAllSlots: false,
          title: {
            fluid: true,
            size: 'default',
          },
        }"
      />
      <CardsCircleImageWithInfo
        :link="'/'"
        title="Detective Fiction"
        :bordered="true"
        :picture="{
          src: '/heated-rivialry.png',
        }"
        :classes="{
          card: 'fluid-type-relative',
          body: 'tw:px-0 tw:justify-center',
          picture: 'tw:rounded-full tw:overflow-clip tw:bg-grey-10',
          pictureImage:
            'tw:object-contain tw:-rotate-22 tw:translate-y-[3rem] tw:translate-x-[1rem] tw:rounded-none tw:drop-shadow-2xl',
          caption: 'tw:*:text-primary',
        }"
        :config="{
          showAllSlots: false,
          title: {
            fluid: true,
            size: 'default',
          },
        }"
      />
      <CardsCircleImageWithInfo
        :link="'/'"
        title="Legal Thriller"
        :bordered="true"
        :picture="{
          src: '/heated-rivialry.png',
        }"
        :classes="{
          card: 'fluid-type-relative',
          body: 'tw:px-0 tw:justify-center',
          picture: 'tw:rounded-full tw:overflow-clip tw:bg-grey-10',
          pictureImage:
            'tw:object-contain tw:-rotate-22 tw:translate-y-[3rem] tw:translate-x-[1rem] tw:rounded-none tw:drop-shadow-2xl',
          caption: 'tw:*:text-primary',
        }"
        :config="{
          showAllSlots: false,
          title: {
            fluid: true,
            size: 'default',
          },
        }"
      />
      <CardsCircleImageWithInfo
        :link="'/'"
        title="Noir Fiction"
        :bordered="true"
        :picture="{
          src: '/heated-rivialry.png',
        }"
        :classes="{
          card: 'fluid-type-relative',
          body: 'tw:px-0 tw:justify-center',
          picture: 'tw:rounded-full tw:overflow-clip tw:bg-grey-10',
          pictureImage:
            'tw:object-contain tw:-rotate-22 tw:translate-y-[3rem] tw:translate-x-[1rem] tw:rounded-none',
          caption: 'tw:*:text-primary',
        }"
        :config="{
          showAllSlots: false,
          title: {
            fluid: true,
            size: 'default',
          },
        }"
      />
    </LayoutGrid>
  </Block>

  <!-- <Block class="flow tw:flow--lg">
    <Heading size="xl" color="primary">
      Popular Right Now
    </Heading>

    <LayoutGrid minColumnWidth="15" columnCount="6" type="grid">
      <template v-for="(product, i) in popularRightNowProducts" :key="i">
        <CardsImageWithInfo :link="product.prodUrl" :title="product.title" :picture="{
          src: product.prodImages[0]?.medium,
        }" :price="{
          rrp: {
            value: product.price.toString()
          }
        }" :ctas="{
          label: 'Add to basket',
          href: '/',
          classes: {
            base: 'btn',
          },
        }" :classes="{
          card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:row-span-4 tw:flow--1',
          caption: 'tw:min-h-[2lh] tw:mt-cq-md',
          pictureImage: 'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
          body: 'tw:contents',
          content: 'tw:contents',
          price: 'heading-lg fluid tw:text-primary',
          title: 'tw:line-clamp-2',
          ctas: 'tw:flow--cq-lg'
        }" :config="{
              mergeConfig: true,
              showAllSlots: false,
              ctaCover: false,
              title: {
                size: 'sm',
                color: 'primary'
              }
            }">
        </CardsImageWithInfo>
      </template>
    </LayoutGrid>
  </Block> -->

  <Block class="flow tw:flow--lg">
    <Heading size="2xl" color="primary"> Popular Right Now </Heading>

    <LayoutGrid
      minColumnWidth="15"
      columnCount="6"
      type="grid"
      class="tw:gap-y-[calc(var(--layout-grid-gap)*2)]"
    >
      <template v-for="(product, i) in popularRightNowProducts" :key="i">
        <CardsImageWithInfo
          :link="product.prodUrl"
          :title="product.title"
          :picture="{
            src: product.prodImages[0]?.medium,
          }"
          :price="{
            rrp: {
              value: product.price.toString(),
            },
          }"
          :ctas="{
            label: 'Add',
            href: '/',
            size: 'sm',
            type: 'outline', // fix
            classes: {
              base: 'tw:px-3 tw:py-1 btn-sm tw:w-fit',
            },
          }"
          :classes="{
            card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:row-span-4 tw:flow--1',
            caption: 'tw:min-h-[2lh] tw:mt-cq-md',
            pictureImage:
              'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
            body: 'tw:py-0 tw:px-xs tw:gap-y-1',
            content: 'tw:contents',
            contentSlot: 'tw:basis-1/2 tw:flow--0',
            price: 'heading-lg fluid tw:text-primary',
            title: 'tw:line-clamp-2',
            ctas: 'tw:flow--0 tw:basis-1/2 tw:flex tw:justify-end',
          }"
          :config="{
            mergeConfig: true,
            showAllSlots: false,
            ctaCover: false,
            title: {
              size: 'sm',
              color: 'primary',
            },
          }"
        >
        </CardsImageWithInfo>
      </template>
    </LayoutGrid>
  </Block>

  <Block class="flow tw:flow--lg" paddingY="2xl">
    <Heading size="2xl" color="primary"> Top Paid </Heading>
    <div class="tw:overflow-x-auto">
      <LayoutGrid
        minColumnWidth="20"
        columnCount="5"
        type="grid"
        class="products-counter tw:min-w-[calc((var(--root-max-wrapper-width)*1px)-var(--layout-gap))]"
      >
        <template
          v-for="(product, i) in chunkArray(populateProductArray(15), 3)"
          :key="i"
        >
          <!-- <pre>{{ product }}</pre> -->
          <div
            class="tw:flex tw:flex-col tw:gap-md tw:row-rule-solid tw:row-rule-[1px] tw:row-rule-grey-10"
          >
            <div
              v-for="(subProduct, j) in product"
              :key="j"
              :style="{ '--product-index': i * 3 + j + 1 }"
            >
              <CardsImageWithInfo
                :link="subProduct.prodUrl"
                :title="subProduct.title"
                :picture="{
                  src: subProduct.prodImages[0]?.medium,
                }"
                :classes="{
                  card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:[--card-left-col:55px] tw:row-span-4 tw:flow--1',
                  caption: 'tw:min-h-[2lh] tw:mt-cq-md',
                  picture: 'tw:self-center',
                  pictureImage:
                    'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
                  price: 'heading-lg fluid tw:text-primary',
                  title:
                    'tw:*:line-clamp-2 tw:grid tw:grid-cols-[min-content_1fr] tw:place-items-center',
                  ctas: 'tw:flow--cq-lg',
                }"
                :config="{
                  mergeConfig: true,
                  showAllSlots: false,
                  fixedLayout: 'col',
                  ctaCover: false,
                  title: {
                    size: 'sm',
                    color: 'primary',
                  },
                }"
              >
              </CardsImageWithInfo>
            </div>
          </div>
        </template>
      </LayoutGrid>
    </div>
  </Block>

  <Block
    class="flow tw:flow--lg tw:overflow-clip"
    paddingTop="xl"
    data-surface="primary"
  >
    <!-- <Heading size="xl" color="primary">
      Books we love
    </Heading> -->
    <div>
      <LayoutGrid
        minColumnWidth="20"
        columnCount="5"
        type="grid"
        class="tw:[--image-offset-multiplier:5]"
      >
        <CardsImageWithInfo
          link="/"
          title="Books we love"
          :classes="{
            card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:row-span-4 tw:flow--1 tw:overflow-visible tw:[--card-gap-column:var(--space-xl)]',
            picture:
              'tw:self-center tw:grid tw:*:relative tw:justify-start tw:@container tw:grid-cols-1',
            pictureImage:
              'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
            price: 'heading-lg fluid tw:text-primary',
            title: 'tw:*:line-clamp-2',
            ctas: 'tw:flow--cq-lg',
          }"
          :config="{
            mergeConfig: true,
            showAllSlots: false,
            ctaCover: false,
            title: {
              size: '2xl',
              color: 'primary',
            },
            directionLayout: {
              row: {
                reverseOrder: true,
              },
            },
          }"
        >
          <!-- <template #picture>
            <template v-for="(data, i) in popularRightNowProducts" :key="i">
                     <img
                      :src="data.prodImages[0]?.medium"
                      class="tw:ml-[calc((var(--image-offset)*1%)*var(--image-offset-multiplier,1))] tw:z-[var(--image-z-index)] tw:rotate-[calc(var(--rotate)*1deg)] tw:translate-z-[calc(var(--rotate)*1px]"
                      :style="{ '--rotate': `${popularRightNowProducts.length * i}`, '--image-offset': `${popularRightNowProducts.length * i}`, '--image-z-index': `${popularRightNowProducts.length - i}` }"
                    />             
                  </template>
          </template> -->
          <template #picture>
            <div
              class="book-wave tw:translate-y-[10%]"
              :style="{ '--total': popularRightNowProducts.length }"
            >
              <img
                v-for="(data, i) in popularRightNowProducts"
                :key="i"
                :src="data.prodImages[0]?.medium"
                :alt="data.title"
                :style="{
                  '--i': i,
                  '--z': popularRightNowProducts.length - i,
                }"
              />
            </div>
          </template>
          <template #content>
            <p>See recommended books from our team.</p>
          </template>
        </CardsImageWithInfo>
      </LayoutGrid>
    </div>
  </Block>

  <Block class="flow tw:flow--lg" paddingY="2xl">
    <Heading size="2xl"> Popular Right Now </Heading>

    <LayoutGrid type="grid" minColumnWidth="5" :columns="8">
      <template v-for="(product, i) in populateProductArray(8)" :key="i">
        <CardsImageWithInfo
          link="/"
          :title="product.title || ''"
          :picture="{
            src: product.prodImages[0]?.medium,
            lazy: true,
          }"
          :price="{
            rrp: {
              value: product.price.toString(),
            },
          }"
          :ctas="{
            label: 'Add to basket',
            href: '/',
            type: 'outline',
            size: 'sm',
            classes: {
              base: 'btn',
            },
          }"
          :classes="{
            card: 'tw:grid-rows-subgrid tw:[--card-picture-aspect:2/3] tw:row-span-4 tw:flow--1',
            caption: 'tw:min-h-[2lh] tw:text-default tw:mt-cq-md',
            body: 'tw:contents',
            pictureImage:
              'tw:object-contain tw:object-bottom tw:drop-shadow-lg',
            content: 'tw:contents',
            price: 'tw:text-md',
          }"
          :config="{
            mergeConfig: true,
            showAllSlots: false,
            ctaCover: false,
            title: {
              size: 'sm',
            },
          }"
        >
        </CardsImageWithInfo>
      </template>
    </LayoutGrid>
  </Block>

  <Block class="flow tw:flow--lg" paddingBottom="2xl">
    <Heading size="2xl"> Popular Right Now </Heading>

    <LayoutGrid type="grid" :minColumnWidth="40" :columns="2">
      <template v-for="(product, i) in populateProductArray(2)" :key="i">
        <CardsImageWithInfo
          link="/"
          :title="product.title || ''"
          :picture="{
            src: product.prodImages[0]?.medium,
          }"
          :price="{
            rrp: {
              value: product.price.toString(),
            },
          }"
          :ctas="{
            label: 'Add to basket',
            href: '/',
            type: 'outline',
            size: 'sm',
            classes: {
              base: 'btn',
            },
          }"
          :classes="{
            card: 'tw:[--card-left-col:max-content]',
            picture: 'tw:*:max-w-[150px] tw:*:m-cq-lg tw:bg-grey-10',
          }"
          :config="{
            mergeConfig: true,
            showAllSlots: false,
            ctaCover: false,
            fixedLayout: 'col',
            title: {
              size: 'default',
            },
          }"
        >
        </CardsImageWithInfo>
      </template>
    </LayoutGrid>
  </Block>

  <Block class="flow tw:flow--lg" paddingBottom="2xl">
    <Heading size="2xl"> Trending Authors </Heading>

    <LayoutGrid type="flex">
      <template
        v-for="(color, i) in [
          'primary',
          'secondary',
          'tertiary',
          'light',
          'dark',
          'grey',
          'primary',
          'secondary',
        ]"
        :key="i"
      >
        <Card
          title="John Ternus"
          :picture="{
            src: '/profile.png',
            ratio: '3/2', /// needs fixing
          }"
          :classes="{
            pictureImage:
              'tw:mix-blend-luminosity tw:aspect-[3/2] tw:object-contain tw:-translate-y-[10px]',
            body: 'tw:p-cq-xl',
          }"
          :config="{
            showAllSlots: false,
            surface: color,
            backdrop: true,
            directionLayout: {
              row: {
                backdropDirection: 'to-top',
                backdropAnchorToPicture: true,
              },
            },
          }"
        />
      </template>
    </LayoutGrid>
  </Block>


    <Block>
      <CarouselEmbla
        :slides="populateProductArray(8)"        
        :options="{}"
        class="tw:[--embla-slide-width:20%]"
      >
        <template #slides>
          <template v-for="(slide, index) in populateProductArray(8)" :key="index">
            <div class="embla__slide">
              <CardsImageWithInfo
                :title="slide.title || ''"
                :picture="{ src: slide.prodImages[0]?.medium }"
                :price="{ rrp: { value: slide.price.toString() } }"
                :config="{
                  showConfig: false
                }"
              />
            </div>
          </template>
        </template>
      </CarouselEmbla>
    </Block>

</template>

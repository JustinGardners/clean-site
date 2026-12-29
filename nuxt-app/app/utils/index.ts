import popularRightNowProducts from '../data/popular_right_now.json'

export const sanitizeParams = (value: unknown) => {
  if (Array.isArray(value)) {
    value = value[0]
  }

  const raw = String(value ?? "").trim()
    .replace(/[-_]+/g, " ")
    .replace(/[^a-zA-Z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()

  return raw
}

export const hyphenateParam = (value: unknown) => {
  if (Array.isArray(value)) {
    value = value[0]
  }

  const raw = String(value ?? "").trim()
    .replace(/[-_]+/g, " ")
    .replace(/[^a-zA-Z0-9 ]+/g, " ")
    .replace(/\s+/g, "-")
    .trim()

  return raw
}

export const chunkArray = (array: any[], size: number) => {
  const chunkedArray = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArray.push(array.slice(i, i + size));
  }
  return chunkedArray;
};

export const populateProductArray = (count: number) => {
  const products = [];
  for (let i = 0; i < count; i++) {
    products.push({
      title:
        i < popularRightNowProducts.length
          ? popularRightNowProducts[i]?.title
          : `Product ${i + 1}`,
      prodUrl: popularRightNowProducts[i]?.prodUrl,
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

export const cssCarouselIsSupported = () => {
  return typeof window !== "undefined" && "CSS" in window && "supports" in window.CSS && window.CSS.supports("selector(::scroll-marker)")
}

export const getPrimaryPointerType = (): 'coarse' | 'pointer' => {
  if (typeof window === "undefined") {
    return 'pointer'
  }

  if (window.matchMedia('(pointer: coarse)').matches) {
    return 'coarse'
  }

  return 'pointer'
}


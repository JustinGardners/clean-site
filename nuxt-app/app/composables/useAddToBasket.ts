import type { BasketItem } from '~/types';

export default function useAddToBasket() {
    const basket = useState<BasketItem[]>('basket');

    const addToBasket = (productId: number, quantity: number, price: number) => {
    console.log(`Adding product with ID of (${productId}) with quantity ${quantity} to basket`);
    if (basket.value.some(item => item.productId === productId)) {
        basket.value = basket.value.map(item => item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item);
        return;
    };
    basket.value.push({ productId, quantity, price: price || 0 });
    };    
    return {
        addToBasket,
        basket
    };
}
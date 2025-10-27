// src/model/basket.ts
export interface BasketItem {
    dishId: number;
    name: string;
    quantity: number;
    price: number;
}

export interface Basket {
    restaurantId: string;
    items: BasketItem[];
    totalPrice: number;
}

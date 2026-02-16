import { createContext, useContext, useMemo, useState } from 'react';

export interface CartItem {
    id: string,
    title: string,
    price: number
}
interface CartContextType {
    cart: CartItem[],
    cartCount: number,
    totalPrice: number,
    addItemtoCart: (value: CartItem) => void
    removeItemfromCart: (id: string) => void
    isInCart: (id: string) => boolean
}
const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([])

    const addItemtoCart = (item: CartItem) => {
        setCart((prev) => {
            const exists = prev.some((c) => c.id === item.id);
            if (exists) {
                console.log('item already in cart');
                return prev;
            }
            return [...prev, item];
        });
    }
    const removeItemfromCart = (id: string) => {
        setCart((prev) => prev.filter((c) => c.id !== id))
    }
    const isInCart = (id: string): boolean => {
        return cart.some((c) => c.id === id)
    }
    const cartCount = cart.length
    const totalPrice = useMemo(
        () => cart.reduce((a, b) => a + b.price, 0),
        [cart]
    )

    return (
        <CartContext.Provider value={{ cart, cartCount, totalPrice, addItemtoCart, removeItemfromCart, isInCart }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }
    return context;
}
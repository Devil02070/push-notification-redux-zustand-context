import { create } from 'zustand'

interface CartItem {
    id: string,
    title: string,
    price: number
}
interface CartStoreType {
    cart: CartItem[],
    itemCount: () => number,
    totalPrice: () => number,
    clearCart:()=>void,
    isInCart: (id: string) => boolean
    addProducttoCard: (item: CartItem) => void
    removeProductfromCart: (id: string) => void
}

export const useCartStore = create<CartStoreType>((set, get) => ({
    cart: [],
    itemCount: () => get().cart.length,
    totalPrice: () => get().cart.reduce((a, b) => a + b.price, 0),
    clearCart:()=> set({cart:[]}),
    isInCart: (id) => get().cart.some((c) => c.id === id),

    addProducttoCard: (item) => {
        set((state) => {
            const productExist = state.cart.some(p => p.id === item.id)
            if (productExist) {
                return state
            }
            return {
                cart: [...state.cart, item],
            }
        })
    },
    removeProductfromCart: (id) => {
        set((state) => {
            return {
                cart: state.cart.filter((f) => f.id !== id),
            }
        })
    }
}))
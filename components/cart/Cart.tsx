import { useCartStore } from "@/store/useCartStore";
import { Button, StyleSheet, Text, View } from "react-native";

export default function CartComponent() {
    // const { cart, cartCount, totalPrice, removeItemfromCart } = useCart()
    const {cart, totalPrice, removeProductfromCart} = useCartStore();
    return (
        <View style={styles.cartContainer}>
            {/* <Text>Cart {cartCount}</Text> */}
            {
                cart.length ?
                    <View style={styles.cartRow}>
                        {
                            cart.map((item, i) => {
                                return (
                                    <View key={i} style={styles.cartPrduct}>
                                        <Text>{item.title}</Text>
                                        <Text>price: ${item.price}</Text>
                                        <Button title="Remove from cart" onPress={() => removeProductfromCart(item.id)} />
                                    </View>
                                )
                            })
                        }
                        <View>
                            <Text>
                                Cart Total : ${totalPrice()}
                            </Text>
                        </View>
                    </View>
                    :
                    <View>
                        <Text>No Items in Cart</Text>
                    </View>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    cartContainer: {
        backgroundColor: 'red',
        padding: 16,
    },
    cartRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15
    },
    cartPrduct: {
        backgroundColor: 'green',
        padding: 10,
        width: '47%',
    }
})
// import { useCart } from "@/context/CartContext";
// import { Button, StyleSheet, Text, View } from "react-native";

// export default function CartComponent() {
//     const { cart, cartCount, totalPrice, removeItemfromCart } = useCart()
//     return (
//         <View style={styles.cartContainer}>
//             <Text>Cart {cartCount}</Text>
//             {
//                 cart.length ?
//                     <View style={styles.cartRow}>
//                         {
//                             cart.map((item, i) => {
//                                 return (
//                                     <View key={i} style={styles.cartPrduct}>
//                                         <Text>{item.title}</Text>
//                                         <Text>price: ${item.price}</Text>
//                                         <Button title="Remove from cart" onPress={() => removeItemfromCart(item.id)} />
//                                     </View>
//                                 )
//                             })
//                         }
//                         <View>
//                             <Text>
//                                 Cart Total : ${totalPrice}
//                             </Text>
//                         </View>
//                     </View>
//                     :
//                     <View>
//                         <Text>No Items in Cart</Text>
//                     </View>
//             }
//         </View>
//     )
// }

// const styles = StyleSheet.create({
//     cartContainer: {
//         backgroundColor: 'red',
//         padding: 16,
//     },
//     cartRow: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         gap: 15
//     },
//     cartPrduct: {
//         backgroundColor: 'green',
//         padding: 10,
//         width: '47%',
//     }
// })
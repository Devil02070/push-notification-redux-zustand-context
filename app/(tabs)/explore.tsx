import CartComponent from '@/components/cart/Cart';
import { CartItem } from '@/context/CartContext';
import { useCartStore } from '@/store/useCartStore';
import { useCounterStore } from '@/store/useCounterStore';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function TabTwoScreen() {

  const { z_count, z_increment, z_decrement } = useCounterStore()
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.productscontainer}>
          <Text>Products</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
            <ProductCard id="product_1" title="Product 1" price={20} />
            <ProductCard id="product_2" title="Product 2" price={40} />
            <ProductCard id="product_3" title="Product 3" price={50} />
            <ProductCard id="product_4" title="Product 3" price={60} />
            <ProductCard id="product_5" title="Product 3" price={14} />
          </View>
        </View>

        {/* Cart component */}
        <CartComponent />

        <View>
          <Text>Zustand</Text>
          <View>
            <Text style={{ color: '#ffffff' }}>count:{z_count}</Text>
            <Button title='Inc' onPress={() => z_increment()} />
            <Button title='Dec' onPress={() => z_decrement()} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// export const ProductCard = ({ id, title, price }: CartItem) => {
//   const { addItemtoCart, isInCart } = useCart()
//   return (
//     <View style={styles.productCard}>
//       <Text>{title}</Text>
//       <Text>Price: ${price}</Text>
//       <Button
//         title={isInCart(id) ? 'In Cart' : 'Add to Cart'}
//         onPress={() => addItemtoCart({ id, title, price })} />
//     </View>
//   )
// }

export const ProductCard = ({ id, title, price }: CartItem) => {
  // const { addItemtoCart, isInCart } = useCart()
  const {addProducttoCard, isInCart} = useCartStore()
  return (
    <View style={styles.productCard}>
      <Text>{title}</Text>
      <Text>Price: ${price}</Text>
      <Button
        title={isInCart(id) ? 'In Cart' : 'Add to Cart'}
        onPress={() => addProducttoCard({ id, title, price })} />
    </View>
  )
}


const styles = StyleSheet.create({
  productscontainer: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  productCard: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 14,
    width: '47%'
  }
})
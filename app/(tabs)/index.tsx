import { View, Text, StyleSheet, Image } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.title}>TechGears Store</Text>
      </View>

      {/* ROW 1 */}
      <View style={styles.row}>
        <View style={styles.card}>
          
          {/* Badge Diskon */}
          <View style={styles.badge}>
            <Text style={styles.badgeText}>20%</Text>
          </View>

          <Image
            source={require('../../assets/images/laptop.png')}
            style={styles.image}
          />
          <Text style={styles.productName}>Laptop</Text>
          <Text style={styles.price}>Rp 9.800.000</Text>
        </View>

        <View style={styles.card}>

        <View style={styles.badge2}>
            <Text style={styles.badgeText}>off</Text>
          </View>

          <Image
            source={require('../../assets/images/handphone.png')}
            style={styles.image}
          />
          <Text style={styles.productName}>Handphone</Text>
          <Text style={styles.price}>Rp 3.500.000</Text>
        </View>
      </View>

      {/* ROW 2 */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Image
            source={require('../../assets/images/keyboard.png')}
            style={styles.image}
          />
          <Text style={styles.productName}>Keyboard</Text>
          <Text style={styles.price}>Rp 299.000</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require('../../assets/images/mouse.png')}
            style={styles.image}
          />
          <Text style={styles.productName}>Mouse</Text>
          <Text style={styles.price}>Rp 170.000</Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    paddingTop: 50,
    backgroundColor: '#0f172a',
  },

  header: {
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  card: {
    flex: 1,
    backgroundColor: '#1e293b',
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
    position: 'relative',
  },

  image: {
    width: 80,
    height: 80,
    marginBottom: 10,
    borderRadius: 10,
  },

  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },

  price: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 5,
  },

  badge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'green',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    zIndex: 1,
  },

  badge2: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'red',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    zIndex: 1,
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
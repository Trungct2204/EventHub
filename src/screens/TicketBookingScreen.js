// TicketBookingScreen mo phong quy trinh chon so luong va xac nhan dat ve.
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TicketBookingScreen({ event, onBack, onBooked }) {
  const [quantity, setQuantity] = useState(1);

  const handleConfirm = () => {
    if (!event) return;
    Alert.alert(
      'Booking confirmed',
      `Booked ${quantity} ticket${quantity > 1 ? 's' : ''} for ${event.title} ($${quantity * 25}).`,
      [{ text: 'View tickets', onPress: () => onBooked(event, quantity) }],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack}><Text style={styles.back}>←  Back to event</Text></Pressable>
        <Text style={styles.heading}>Get tickets</Text>
        <Text style={styles.eventTitle}>{event?.title}</Text>
        <Text style={styles.meta}>{event?.date}  ·  {event?.place}</Text>
        <View style={styles.summary}>
          <Text style={styles.label}>General admission</Text>
          <Text style={styles.price}>$25 / ticket</Text>
          <View style={styles.quantity}>
            <Pressable onPress={() => setQuantity((value) => Math.max(1, value - 1))} style={styles.step}>
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.count}>{quantity}</Text>
            <Pressable onPress={() => setQuantity((value) => value + 1)} style={styles.step}>
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.total}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>${quantity * 25}</Text>
        </View>
        <Pressable onPress={handleConfirm} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Confirm booking</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, padding: 24 },
  back: { color: '#5669FF', fontWeight: '700', marginBottom: 35 },
  heading: { color: '#120D26', fontSize: 29, fontWeight: '600' },
  eventTitle: { color: '#120D26', fontSize: 17, fontWeight: '600', marginTop: 25 },
  meta: { color: '#807D8B', marginTop: 7 },
  summary: { backgroundColor: '#fff', borderRadius: 16, padding: 18, marginTop: 28, borderWidth: 1, borderColor: '#f0f0f5' },
  label: { color: '#120D26', fontWeight: '600' },
  price: { color: '#5669FF', marginTop: 8 },
  quantity: { flexDirection: 'row', alignItems: 'center', marginTop: 22 },
  step: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#edf0ff', alignItems: 'center', justifyContent: 'center' },
  stepText: { color: '#5669FF', fontSize: 22 },
  count: { color: '#120D26', fontSize: 18, fontWeight: '600', marginHorizontal: 22 },
  total: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 28 },
  totalLabel: { color: '#716E80', fontSize: 16 },
  totalPrice: { color: '#120D26', fontSize: 22, fontWeight: '600' },
  button: { height: 52, borderRadius: 13, backgroundColor: '#5669FF', alignItems: 'center', justifyContent: 'center', marginTop: 28 },
  pressed: { opacity: 0.75 },
  buttonText: { color: '#fff', fontWeight: '600' },
});

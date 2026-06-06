import useExpenseStore from '@/store';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView, Platform,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { expenses, loadExpenses, addExpense, deleteExpense } = useExpenseStore();
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => { loadExpenses(); }, []);

  const handleAdd = () => {
    if (!title.trim() || !amount.trim() || isNaN(Number(amount)) || parseFloat(amount) <= 0) {
      Alert.alert('Invalid Input', 'Enter a valid title and amount.');
      return;
    }
    addExpense(title.trim(), amount);
    setTitle('');
    setAmount('');
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete', 'Remove this expense?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>

        {/* Header / Total */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Expense Tracker</Text>
          <Text style={styles.total}>Total: ₦{total.toFixed(2)}</Text>
        </View>

        {/* Input Form */}
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Expense title"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, styles.amountInput]}
            placeholder="Amount"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
          <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
            <Text style={styles.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {/* Expense List */}
        <FlatList
          data={expenses}
          keyExtractor={item => item.id}
          ListEmptyComponent={<Text style={styles.empty}>No expenses yet.</Text>}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemAmount}>₦{item.amount.toFixed(2)}</Text>
              </View>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f0f4f8' },
  container: { flex: 1, padding: 16 },
  header: {
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  total: { color: '#FF69B4', fontSize: 28, fontWeight: '800', marginTop: 4 },
  form: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  input: {
    flex: 2,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  amountInput: { flex: 1 },
  addBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  item: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemInfo: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#1e293b' },
  itemAmount: { fontSize: 14, color: '#2563eb', marginTop: 2 },
  deleteBtn: { fontSize: 18, color: '#ef4444', paddingLeft: 10 },
  empty: { textAlign: 'center', color: '#94a3b8', marginTop: 40, fontSize: 15 },
});
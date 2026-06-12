import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function InvoiceScreen({ goBack }) {
  const [invoices, setInvoices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState('');
  const [work, setWork] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    const { data } = await supabase.from('invoices').select('*').order('created_at', { ascending: false });
    if (data) setInvoices(data);
  };

  const addInvoice = async () => {
    if (customer && amount) {
      await supabase.from('invoices').insert([{ customer, work, amount, paid: false }]);
      setCustomer(''); setWork(''); setAmount('');
      setShowForm(false);
      loadInvoices();
    }
  };

  const togglePaid = async (id, paid) => {
    await supabase.from('invoices').update({ paid: !paid }).eq('id', id);
    loadInvoices();
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={goBack} style={styles.backBtn}>
        <Text style={styles.backText}>Wapas Jao</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Invoices</Text>
      <TouchableOpacity style={styles.addBtn} onPress={() => setShowForm(!showForm)}>
        <Text style={styles.addBtnText}>+ Naya Invoice Banao</Text>
      </TouchableOpacity>
      {showForm && (
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Customer naam" value={customer} onChangeText={setCustomer} />
          <TextInput style={styles.input} placeholder="Kaam type" value={work} onChangeText={setWork} />
          <TextInput style={styles.input} placeholder="Amount" value={amount} onChangeText={setAmount} keyboardType="numeric" />
          <TouchableOpacity style={styles.saveBtn} onPress={addInvoice}>
            <Text style={styles.saveBtnText}>Save Karo</Text>
          </TouchableOpacity>
        </View>
      )}
      {invoices.map(inv => (
        <View key={inv.id} style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={styles.cardName}>{inv.customer}</Text>
            <TouchableOpacity
              style={[styles.badge, {backgroundColor: inv.paid ? '#F0FDF4' : '#FFF7ED'}]}
              onPress={() => togglePaid(inv.id, inv.paid)}>
              <Text style={[styles.badgeText, {color: inv.paid ? '#16A34A' : '#C2410C'}]}>
                {inv.paid ? 'Paid' : 'Pending'}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.cardWork}>{inv.work}</Text>
          <Text style={styles.cardAmount}>Rs. {inv.amount}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#F8FAFC', padding:20, paddingTop:40 },
  backBtn: { backgroundColor:'#2563EB', padding:14, borderRadius:10, alignItems:'center', marginBottom:16 },
  backText: { color:'white', fontSize:15, fontWeight:'bold' },
  title: { fontSize:28, fontWeight:'bold', color:'#1E293B', marginBottom:16 },
  addBtn: { backgroundColor:'#9333EA', borderRadius:12, padding:14, alignItems:'center', marginBottom:16 },
  addBtnText: { color:'white', fontSize:15, fontWeight:'600' },
  form: { backgroundColor:'white', borderRadius:12, padding:16, marginBottom:16, elevation:2 },
  input: { borderWidth:1, borderColor:'#E2E8F0', borderRadius:8, padding:12, marginBottom:10, fontSize:14 },
  saveBtn: { backgroundColor:'#9333EA', borderRadius:8, padding:12, alignItems:'center' },
  saveBtnText: { color:'white', fontSize:14, fontWeight:'600' },
  card: { backgroundColor:'white', borderRadius:12, padding:16, marginBottom:10, elevation:2 },
  cardTop: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:6 },
  cardName: { fontSize:15, fontWeight:'600', color:'#1E293B' },
  badge: { borderRadius:6, paddingHorizontal:8, paddingVertical:4 },
  badgeText: { fontSize:12, fontWeight:'600' },
  cardWork: { fontSize:13, color:'#64748B', marginBottom:4 },
  cardAmount: { fontSize:18, fontWeight:'bold', color:'#1E293B' },
});
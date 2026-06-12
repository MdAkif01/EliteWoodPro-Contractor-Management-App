import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function CustomerScreen({ goBack }) {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [work, setWork] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    const { data } = await supabase.from('customers').select('*').order('created_at', { ascending: false });
    if (data) setCustomers(data);
  };

  const addCustomer = async () => {
    if (name && phone) {
      await supabase.from('customers').insert([{ name, phone, work }]);
      setName(''); setPhone(''); setWork('');
      setShowForm(false);
      loadCustomers();
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={goBack} style={styles.backBtn}>
        <Text style={styles.backText}>Wapas Jao</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Customers</Text>
      <TouchableOpacity style={styles.addBtn} onPress={() => setShowForm(!showForm)}>
        <Text style={styles.addBtnText}>+ Naya Customer Add Karo</Text>
      </TouchableOpacity>
      {showForm && (
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Customer ka naam" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="Kaam ka type (Tiles, Paint...)" value={work} onChangeText={setWork} />
          <TouchableOpacity style={styles.saveBtn} onPress={addCustomer}>
            <Text style={styles.saveBtnText}>Save Karo</Text>
          </TouchableOpacity>
        </View>
      )}
      {customers.map(c => (
        <View key={c.id} style={styles.card}>
          <View style={styles.cardLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{c.name[0]}</Text>
            </View>
            <View>
              <Text style={styles.cardName}>{c.name}</Text>
              <Text style={styles.cardWork}>{c.work}</Text>
              <Text style={styles.cardPhone}>{c.phone}</Text>
            </View>
          </View>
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
  addBtn: { backgroundColor:'#2563EB', borderRadius:12, padding:14, alignItems:'center', marginBottom:16 },
  addBtnText: { color:'white', fontSize:15, fontWeight:'600' },
  form: { backgroundColor:'white', borderRadius:12, padding:16, marginBottom:16, elevation:2 },
  input: { borderWidth:1, borderColor:'#E2E8F0', borderRadius:8, padding:12, marginBottom:10, fontSize:14 },
  saveBtn: { backgroundColor:'#16A34A', borderRadius:8, padding:12, alignItems:'center' },
  saveBtnText: { color:'white', fontSize:14, fontWeight:'600' },
  card: { backgroundColor:'white', borderRadius:12, padding:16, marginBottom:10, elevation:2 },
  cardLeft: { flexDirection:'row', alignItems:'center', gap:12 },
  avatar: { width:44, height:44, borderRadius:22, backgroundColor:'#EFF6FF', alignItems:'center', justifyContent:'center' },
  avatarText: { fontSize:18, fontWeight:'bold', color:'#2563EB' },
  cardName: { fontSize:15, fontWeight:'600', color:'#1E293B' },
  cardWork: { fontSize:12, color:'#64748B', marginTop:2 },
  cardPhone: { fontSize:12, color:'#2563EB', marginTop:2 },
});
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useState } from 'react';

export default function WorkersScreen({ goBack }) {
  const [workers, setWorkers] = useState([
    { id: 1, name: 'Arjun Singh', phone: '9811122233', skill: 'Plumber', wage: '800' },
    { id: 2, name: 'Raju Mistri', phone: '9822233344', skill: 'Painter', wage: '700' },
    { id: 3, name: 'Vikram', phone: '9833344455', skill: 'Electrician', wage: '900' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [skill, setSkill] = useState('');
  const [wage, setWage] = useState('');

  const addWorker = () => {
    if (name && phone) {
      setWorkers([...workers, { id: Date.now(), name, phone, skill, wage }]);
      setName(''); setPhone(''); setSkill(''); setWage('');
      setShowForm(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={goBack} style={styles.backBtn}>
        <Text style={styles.backText}>⬅ Wapas Jao</Text>
      </TouchableOpacity>
      <Text style={styles.title}>👷 Workers</Text>
      <TouchableOpacity style={styles.addBtn} onPress={() => setShowForm(!showForm)}>
        <Text style={styles.addBtnText}>+ Naya Worker Add Karo</Text>
      </TouchableOpacity>
      {showForm && (
        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Worker ka naam" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="Skill (Plumber/Painter/Electric)" value={skill} onChangeText={setSkill} />
          <TextInput style={styles.input} placeholder="Daily wage (₹)" value={wage} onChangeText={setWage} keyboardType="numeric" />
          <TouchableOpacity style={styles.saveBtn} onPress={addWorker}>
            <Text style={styles.saveBtnText}>✅ Save Karo</Text>
          </TouchableOpacity>
        </View>
      )}
      {workers.map(w => (
        <View key={w.id} style={styles.card}>
          <View style={styles.cardLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{w.name[0]}</Text>
            </View>
            <View>
              <Text style={styles.cardName}>{w.name}</Text>
              <Text style={styles.cardSkill}>🔧 {w.skill}</Text>
              <Text style={styles.cardPhone}>📞 {w.phone}</Text>
            </View>
          </View>
          <View style={styles.wageBox}>
            <Text style={styles.wageText}>₹{w.wage}</Text>
            <Text style={styles.wageLabel}>per day</Text>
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
  addBtn: { backgroundColor:'#EA580C', borderRadius:12, padding:14, alignItems:'center', marginBottom:16 },
  addBtnText: { color:'white', fontSize:15, fontWeight:'600' },
  form: { backgroundColor:'white', borderRadius:12, padding:16, marginBottom:16, elevation:2 },
  input: { borderWidth:1, borderColor:'#E2E8F0', borderRadius:8, padding:12, marginBottom:10, fontSize:14 },
  saveBtn: { backgroundColor:'#EA580C', borderRadius:8, padding:12, alignItems:'center' },
  saveBtnText: { color:'white', fontSize:14, fontWeight:'600' },
  card: { backgroundColor:'white', borderRadius:12, padding:16, marginBottom:10, elevation:2, flexDirection:'row', justifyContent:'space-between', alignItems:'center' },
  cardLeft: { flexDirection:'row', alignItems:'center', gap:12 },
  avatar: { width:44, height:44, borderRadius:22, backgroundColor:'#FFF7ED', alignItems:'center', justifyContent:'center' },
  avatarText: { fontSize:18, fontWeight:'bold', color:'#EA580C' },
  cardName: { fontSize:15, fontWeight:'600', color:'#1E293B' },
  cardSkill: { fontSize:12, color:'#64748B', marginTop:2 },
  cardPhone: { fontSize:12, color:'#2563EB', marginTop:2 },
  wageBox: { alignItems:'center' },
  wageText: { fontSize:16, fontWeight:'bold', color:'#16A34A' },
  wageLabel: { fontSize:11, color:'#64748B' },
});
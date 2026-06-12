import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { useState } from 'react';
import CustomerScreen from './CustomerScreen';
import WorkOrderScreen from './WorkOrderScreen';
import InvoiceScreen from './InvoiceScreen';
import WorkersScreen from './WorkersScreen';

export default function App() {
  const [screen, setScreen] = useState('home');

  if (screen === 'customers') return <CustomerScreen goBack={() => setScreen('home')} />;
  if (screen === 'workorder') return <WorkOrderScreen goBack={() => setScreen('home')} />;
  if (screen === 'invoice') return <InvoiceScreen goBack={() => setScreen('home')} />;
  if (screen === 'workers') return <WorkersScreen goBack={() => setScreen('home')} />;

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>EWP</Text>
        </View>
        <View>
          <Text style={styles.appName}>EliteWoodPro</Text>
          <Text style={styles.sub}>Professional Contractor App</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.row}>
        <View style={[styles.card, {backgroundColor:'#FFF8E7', borderLeftWidth:4, borderLeftColor:'#D4A017'}]}>
          <Text style={styles.cardNum}>3</Text>
          <Text style={styles.cardLabel}>Active Jobs</Text>
        </View>
        <View style={[styles.card, {backgroundColor:'#FFF1F0', borderLeftWidth:4, borderLeftColor:'#C2410C'}]}>
          <Text style={[styles.cardNum, {color:'#C2410C'}]}>18,500</Text>
          <Text style={styles.cardLabel}>Pending (Rs)</Text>
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.card, {backgroundColor:'#F0FDF4', borderLeftWidth:4, borderLeftColor:'#16A34A'}]}>
          <Text style={styles.cardNum}>5</Text>
          <Text style={styles.cardLabel}>Workers Today</Text>
        </View>
        <View style={[styles.card, {backgroundColor:'#EFF6FF', borderLeftWidth:4, borderLeftColor:'#2563EB'}]}>
          <Text style={styles.cardNum}>2</Text>
          <Text style={styles.cardLabel}>Done This Week</Text>
        </View>
      </View>

      {/* Buttons */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <TouchableOpacity style={[styles.btn, {backgroundColor:'#2563EB'}]} onPress={() => setScreen('customers')}>
        <Text style={styles.btnIcon}>👥</Text>
        <Text style={styles.btnText}>Customers</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, {backgroundColor:'#16A34A'}]} onPress={() => setScreen('workorder')}>
        <Text style={styles.btnIcon}>🔨</Text>
        <Text style={styles.btnText}>Naya Kaam</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, {backgroundColor:'#9333EA'}]} onPress={() => setScreen('invoice')}>
        <Text style={styles.btnIcon}>🧾</Text>
        <Text style={styles.btnText}>Invoice Banao</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, {backgroundColor:'#EA580C'}]} onPress={() => setScreen('workers')}>
        <Text style={styles.btnIcon}>👷</Text>
        <Text style={styles.btnText}>Workers</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#F8F4EF', padding:20, paddingTop:50 },
  header: { flexDirection:'row', alignItems:'center', gap:14, marginBottom:24, backgroundColor:'#5C2D0A', padding:16, borderRadius:16 },
  logoBox: { width:56, height:56, borderRadius:12, backgroundColor:'#D4A017', alignItems:'center', justifyContent:'center', borderWidth:2, borderColor:'#F5C842' },
  logoText: { fontSize:18, fontWeight:'bold', color:'#5C2D0A' },
  appName: { fontSize:20, fontWeight:'bold', color:'white' },
  sub: { fontSize:12, color:'#D4A017', marginTop:2 },
  row: { flexDirection:'row', gap:12, marginBottom:12 },
  card: { flex:1, borderRadius:12, padding:16, backgroundColor:'white' },
  cardNum: { fontSize:22, fontWeight:'bold', color:'#1E293B' },
  cardLabel: { fontSize:12, color:'#64748B', marginTop:4 },
  sectionTitle: { fontSize:16, fontWeight:'600', color:'#5C2D0A', marginBottom:12, marginTop:8 },
  btn: { borderRadius:12, padding:16, marginBottom:10, flexDirection:'row', alignItems:'center', gap:12 },
  btnIcon: { fontSize:20 },
  btnText: { color:'white', fontSize:15, fontWeight:'600' },
});
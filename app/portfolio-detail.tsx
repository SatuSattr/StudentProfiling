import { RoughShadow } from '@/components/ui/rough-shadow';
import { API_URL } from '@/constants/api';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Animated,
    Modal,
    Platform,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ── Lazy Image: fade-in setelah load ─────────────────────────────────────────
const LazyImage = ({ uri, style }: { uri: string; style: any }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  const onLoad = () => {
    Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  };

  return (
    <Animated.Image
      source={{ uri }}
      style={[style, { opacity }]}
      resizeMode="cover"
      onLoad={onLoad}
    />
  );
};

// ── Main Component ───────────────────────────────────────────────────────────
export default function PortfolioDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = params.id as string;
  const [item, setItem] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastOpacity = useRef(new Animated.Value(0)).current;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    toastOpacity.setValue(1);

    // Perlahan menghilang
    Animated.sequence([
      Animated.delay(2000),
      Animated.timing(toastOpacity, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      })
    ]).start(() => {
      setToastVisible(false);
      setToastMsg('');
    });
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const stored = await AsyncStorage.getItem('user');
        const currentUser = stored ? JSON.parse(stored) : null;
        setUser(currentUser);

        const res = await fetch(`${API_URL}/api/portofolio/${id}`, {
          headers: { Accept: 'application/json' },
        });
        const json = await res.json();
        if (json.status === 'success' && json.data) {
          setItem(json.data);
        }
      } catch (error) {
        console.error('Load portfolio detail error:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) loadData();
  }, [id]);

  const handleDelete = () => {
    setDeleteModal(true);
  };

  const confirmDelete = async () => {
    setDeleteModal(false);

    try {
      const res = await fetch(`${API_URL}/api/portofolio/${id}`, {
        method: 'DELETE',
        headers: { Accept: 'application/json' }
      });
      const data = await res.json();
      if (data.status === 'success') {
        showToast("PROYEK BERHASIL DIHAPUS");
        setTimeout(() => router.back(), 2000);
      } else {
        if (Platform.OS === 'web') window.alert("Gagal: " + (data.message || "Gagal menghapus portofolio."));
        else Alert.alert("Gagal", data.message || "Gagal menghapus portofolio.");
      }
    } catch (error) {
      if (Platform.OS === 'web') window.alert("Gagal terhubung ke server.");
      else Alert.alert("Error", "Gagal terhubung ke server.");
    }
  };

  const handleEdit = () => {
    router.push({ pathname: '/portfolio-add', params: { id } } as any);
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#cbd5e1', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor="#253341" translucent />
        <ActivityIndicator size="large" color="#FF7F50" />
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#cbd5e1', justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor="#253341" translucent />
        <Text style={{ fontFamily: 'Inter-Bold', fontSize: 16, color: '#000' }}>Portfolio tidak ditemukan.</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={{ fontFamily: 'Inter-Bold', fontSize: 14, color: '#FF7F50' }}>Kembali</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isImage = item.thumbnail && /\.(jpeg|jpg|gif|png|webp)$/i.test(item.thumbnail);
  const formattedDate = new Date(item.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '.');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#cbd5e1' }}>
      <StatusBar barStyle="light-content" backgroundColor="#253341" translucent />

      {/* ── Toast Notification ── */}
      {toastVisible && (
        <Animated.View style={{
          position: 'absolute', top: 50, left: 20, right: 20, zIndex: 9999,
          opacity: toastOpacity
        }} pointerEvents="none">
          <RoughShadow
            shadowOffset={4}
            contentStyle={{
              backgroundColor: '#22c55e',
              paddingVertical: 12,
              paddingHorizontal: 16,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Ionicons name="checkmark-circle" size={24} color="#000" />
            <Text style={{ fontFamily: 'Inter-Black', fontSize: 13, color: '#000', letterSpacing: 0.5 }}>
              {toastMsg}
            </Text>
          </RoughShadow>
        </Animated.View>
      )}

      {/* ── Header ── */}
      <View style={{ backgroundColor: '#ffffff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16, borderBottomWidth: 3, borderColor: '#000' }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={{ position: 'absolute', left: 0, right: 0, alignItems: 'center' }}>
          <Text style={{ fontFamily: 'Inter-Black', fontSize: 16, color: '#000', letterSpacing: 1 }}>PROJECT DETAILS</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity onPress={handleEdit}>
            <Ionicons name="create-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash-outline" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>

        {/* Thumbnail Image Box */}
        {item.thumbnail && (
          <View style={{ marginBottom: 24 }}>
            <RoughShadow
              shadowOffset={6}
              shadowColor="#FF7F50"
              contentStyle={{ height: 200, backgroundColor: '#e2e8f0', overflow: 'hidden' }}
            >
              {isImage ? (
                 <LazyImage uri={item.thumbnail} style={{ width: '100%', height: '100%' }} />
              ) : (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                  <Ionicons name="document-text-outline" size={64} color="#64748b" />
                </View>
              )}
            </RoughShadow>
          </View>
        )}

        {/* Title */}
        <Text style={{ fontFamily: 'Inter-Black', fontSize: 32, color: '#000', textTransform: 'uppercase', marginBottom: 16, lineHeight: 36 }}>
          {item.judul}
        </Text>

        {/* Badges Row 1 */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
          <View style={{ borderWidth: 2, borderColor: '#000', backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text style={{ fontFamily: 'Inter-Bold', fontSize: 10, color: '#000', textTransform: 'uppercase' }}>
              DATE: {formattedDate}
            </Text>
          </View>
        </View>

        {/* Badges Row 2 */}
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          <View style={{ borderWidth: 2, borderColor: '#000', backgroundColor: '#FF7F50', paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text style={{ fontFamily: 'Inter-Bold', fontSize: 10, color: '#fff', textTransform: 'uppercase' }}>
              {user?.jurusan || item.kategori || 'ENGINEERING'}
            </Text>
          </View>
          <View style={{ borderWidth: 2, borderColor: '#000', backgroundColor: '#22c55e', paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text style={{ fontFamily: 'Inter-Bold', fontSize: 10, color: '#fff', textTransform: 'uppercase' }}>
              GRADE {item.nilai}
            </Text>
          </View>
          <View style={{ borderWidth: 2, borderColor: '#000', backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text style={{ fontFamily: 'Inter-Bold', fontSize: 10, color: '#000', textTransform: 'uppercase' }}>
              {item.kategori}
            </Text>
          </View>
        </View>

        {/* Deskripsi Proyek */}
        <View style={{ marginBottom: 20 }}>
          <RoughShadow shadowOffset={4}>
            <View style={{ backgroundColor: '#253341', padding: 12, borderBottomWidth: 3, borderBottomColor: '#000' }}>
              <Text style={{ fontFamily: 'Inter-Bold', fontSize: 12, color: '#fff', letterSpacing: 1.5, textTransform: 'uppercase' }}>
                DESKRIPSI PROYEK
              </Text>
            </View>
            <View style={{ padding: 16 }}>
              <Text style={{ fontFamily: 'Inter-Medium', fontSize: 14, color: '#0f172a', lineHeight: 22 }}>
                {item.deskripsi || 'Tidak ada deskripsi.'}
              </Text>
            </View>
          </RoughShadow>
        </View>

        {/* Tools & Technology */}
        <View style={{ marginBottom: 24 }}>
          <RoughShadow shadowOffset={4}>
            <View style={{ backgroundColor: '#253341', padding: 12, borderBottomWidth: 3, borderBottomColor: '#000' }}>
              <Text style={{ fontFamily: 'Inter-Bold', fontSize: 12, color: '#fff', letterSpacing: 1.5, textTransform: 'uppercase' }}>
                TOOLS & TECHNOLOGY
              </Text>
            </View>
            <View style={{ paddingHorizontal: 16 }}>
              <View style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#cbd5e1', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Ionicons name="build-outline" size={16} color="#000" />
                <Text style={{ fontFamily: 'Inter-SemiBold', fontSize: 13, color: '#0f172a' }}>{item.tools || '-'}</Text>
              </View>
              <View style={{ paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Ionicons name="laptop-outline" size={16} color="#000" />
                <Text style={{ fontFamily: 'Inter-SemiBold', fontSize: 13, color: '#0f172a' }}>{item.teknologi || '-'}</Text>
              </View>
            </View>
          </RoughShadow>
        </View>

        {/* Buttons */}
        <View style={{ gap: 12 }}>
          <TouchableOpacity>
            <RoughShadow
              shadowOffset={4}
              contentStyle={{
                backgroundColor: '#FF7F50', paddingVertical: 14,
                flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
              }}
            >
              <Ionicons name="eye-outline" size={18} color="#000" />
              <Text style={{ fontFamily: 'Inter-Black', fontSize: 12, color: '#000', letterSpacing: 1 }}>LIHAT PROJECT LIVE</Text>
            </RoughShadow>
          </TouchableOpacity>

          <TouchableOpacity>
            <RoughShadow
              shadowOffset={4}
              contentStyle={{
                backgroundColor: '#ffffff', paddingVertical: 14,
                flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8,
              }}
            >
              <Ionicons name="download-outline" size={18} color="#000" />
              <Text style={{ fontFamily: 'Inter-Black', fontSize: 12, color: '#000', letterSpacing: 1 }}>UNDUH LAPORAN (PDF)</Text>
            </RoughShadow>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* ── Delete Confirmation Modal ── */}
      <Modal visible={deleteModal} animationType="fade" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
          <RoughShadow
            shadowOffset={8}
            containerStyle={{ width: '100%' }}
            contentStyle={{ backgroundColor: '#ffffff', borderWidth: 4 }}
          >
            {/* Header */}
            <View style={{ backgroundColor: '#b91c1c', padding: 16, borderBottomWidth: 3, borderBottomColor: '#000', flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={{ backgroundColor: '#FF7F50', borderWidth: 2, borderColor: '#000', padding: 8 }}>
                <Ionicons name="trash" size={24} color="#fff" />
              </View>
              <Text style={{ fontFamily: 'Inter-Black', fontSize: 22, color: '#ffffff', flex: 1, textTransform: 'uppercase' }}>Hapus Proyek?</Text>
            </View>

            {/* Body */}
            <View style={{ padding: 24 }}>
              <Text style={{ fontFamily: 'Inter-Medium', fontSize: 14, color: '#0f172a', lineHeight: 22 }}>
                Apakah kamu yakin ingin menghapus proyek ini? Tindakan ini <Text style={{ fontFamily: 'Inter-Black', textDecorationLine: 'underline' }}>tidak dapat dibatalkan</Text>.
              </Text>

              {/* Project Name Box */}
              <View style={{ marginTop: 20, backgroundColor: '#f1f5f9', borderWidth: 3, borderColor: '#000000', paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Ionicons name="folder-outline" size={20} color="#475569" />
                <Text style={{ fontFamily: 'Inter-SemiBold', fontSize: 13, color: '#0f172a' }} numberOfLines={1}>
                  {item.judul}
                </Text>
              </View>

              {/* Buttons */}
              <View style={{ marginTop: 32, gap: 14 }}>
                <TouchableOpacity onPress={confirmDelete} activeOpacity={0.85}>
                  <RoughShadow
                    shadowOffset={4}
                    contentStyle={{ backgroundColor: '#253341', paddingVertical: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 }}
                  >
                    <Ionicons name="trash-outline" size={16} color="#fff" />
                    <Text style={{ fontFamily: 'Inter-Bold', fontSize: 13, color: '#fff', letterSpacing: 1 }}>HAPUS PROYEK</Text>
                  </RoughShadow>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setDeleteModal(false)} activeOpacity={0.85}>
                  <RoughShadow
                    shadowOffset={4}
                    contentStyle={{ backgroundColor: '#ffffff', paddingVertical: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}
                  >
                    <Text style={{ fontFamily: 'Inter-Bold', fontSize: 13, color: '#0f172a', letterSpacing: 1 }}>BATAL</Text>
                  </RoughShadow>
                </TouchableOpacity>
              </View>
            </View>
          </RoughShadow>
        </View>
      </Modal>

    </SafeAreaView>
  );
}
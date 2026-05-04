import { RoughShadow } from '@/components/ui/rough-shadow';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      const user = await AsyncStorage.getItem('user');
      if (user) {
        router.replace('/(tabs)' as any);
      } else {
        setChecking(false);
      }
    };
    checkLogin();
  }, []);

  if (checking) {
    return (
      <View style={{ flex: 1, backgroundColor: '#253341', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#FF7F50" />
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#253341' }}>
      <StatusBar barStyle="light-content" />
      
      {/* Top Section with Dark Background */}
      <View style={{ flex: 3, paddingHorizontal: 24, paddingTop: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 60 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            {/* Simple Orange Square for Logo with Icon */}
            <RoughShadow 
              shadowOffset={2} 
              contentStyle={{ 
                width: 30, 
                height: 30, 
                backgroundColor: '#FF7F50', 
                justifyContent: 'center', 
                alignItems: 'center' 
              }}
            >
              <Ionicons name="school" size={14} color="#000000" />
            </RoughShadow>
            <Text style={{ fontFamily: 'Inter-Bold', fontSize: 18, color: '#ffffff', letterSpacing: 0.5 }}>SMK Pesat</Text>
          </View>
        </View>

        <View style={{ flex: 1, justifyContent: 'center', paddingBottom: 40 }}>
          <Text style={{ fontFamily: 'Inter-Black', fontSize: 42, color: '#ffffff', lineHeight: 48, marginBottom: 16 }}>
            Profiling &{"\n"}Portofolio Siswa
          </Text>
          <Text style={{ fontFamily: 'Inter-Medium', fontSize: 14, color: '#94a3b8', lineHeight: 20, maxWidth: '80%' }}>
            Lacak prestasi, nilai dan portofolio kamu dalam satu platform.
          </Text>
        </View>
      </View>

      {/* Bottom Section with Light Background - Height Reduced */}
      <View style={{ 
        flex: 1.3, 
        backgroundColor: '#E5E5E5', 
        paddingHorizontal: 24, 
        paddingTop: 30, 
        paddingBottom: 20, 
        alignItems: 'center', 
        justifyContent: 'space-between' 
      }}>
        <View style={{ flexDirection: 'row', gap: 20, width: '100%' }}>
          {/* MASUK KE PORTAL Button */}
          <TouchableOpacity 
            onPress={() => router.push('/login')}
            activeOpacity={0.9}
            style={{ flex: 1 }}
          >
            <RoughShadow 
              shadowOffset={6} 
              contentStyle={{ 
                aspectRatio: 1,
                justifyContent: 'center', 
                alignItems: 'center', 
                backgroundColor: '#FF7F50',
                padding: 10,
                gap: 8
              }}
            >
              <Ionicons name="log-in-outline" size={32} color="#000000" />
              <Text style={{ fontFamily: 'Inter-Black', color: '#000000', fontSize: 12, textAlign: 'center', lineHeight: 16 }}>
                MASUK{"\n"}KE PORTAL
              </Text>
            </RoughShadow>
          </TouchableOpacity>
          
          {/* Lihat Profil Publik Siswa Button */}
          <TouchableOpacity 
            onPress={() => router.push('/public' as any)}
            activeOpacity={0.9}
            style={{ flex: 1 }}
          >
            <RoughShadow 
              shadowOffset={6} 
              contentStyle={{ 
                aspectRatio: 1,
                justifyContent: 'center', 
                alignItems: 'center', 
                backgroundColor: '#ffffff',
                padding: 10,
                gap: 8
              }}
            >
              <Ionicons name="people-outline" size={32} color="#000000"/>
              <Text style={{ fontFamily: 'Inter-Black', color: '#000000', fontSize: 12, textAlign: 'center', lineHeight: 16 }}>
                PUBLIC{"\n"}PROFILES
              </Text>
            </RoughShadow>
          </TouchableOpacity>
        </View>
        
        <Text style={{ fontFamily: 'JetBrainsMono-Regular', fontSize: 10, color: '#64748b' }}>v1.0 - SMK Pesat</Text>
      </View>
    </SafeAreaView>
  );
}

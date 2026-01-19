import { View, TouchableOpacity, Text } from 'react-native'
import React from 'react'
import { useRouter } from '@/.expo/types/router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function index() {
    const router = useRouter();
    
  return (
    <SafeAreaView>
    <View>
      <TouchableOpacity onPress={() => router.push('/(tabs)')}>
      <Text>index</Text>
      </TouchableOpacity>
    </View>
    </SafeAreaView>
  )
}
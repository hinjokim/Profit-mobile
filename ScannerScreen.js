import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Button, Alert, TouchableOpacity } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';

export default function ScannerScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    };

    getCameraPermissions();
  }, []);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    try {
      const parsedData = JSON.parse(data);
      if (parsedData.type === 'PROFIT_LESSON_AUTH') {
        Alert.alert(
          '인증 성공',
          `예약 번호: ${parsedData.bookingId}\n회원님의 출석이 확인되었습니다.`, // Corrected newline escape
          [{ text: '확인', onPress: () => setScanned(false) }]
        );
      } else {
         Alert.alert('오류', '유효하지 않은 QR 코드입니다.', [{ text: '다시 시도', onPress: () => setScanned(false) }]);
      }
    } catch (e) {
      Alert.alert('오류', `데이터 형식 오류: ${data}`, [{ text: '다시 시도', onPress: () => setScanned(false) }]);
    }
  };

  if (hasPermission === null) {
    return <View style={styles.container}><Text>카메라 권한 요청 중...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>카메라 권한이 없습니다.</Text></View>;
  }

  return (
    <View style={styles.container}>
      <CameraView
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "pdf417"],
        }}
        style={StyleSheet.absoluteFillObject}
      />
      
      {/* Overlay UI */}
      <View style={styles.overlay}>
        <View style={styles.topOverlay}>
          <Text style={styles.titleText}>QR 코드를 스캔하세요</Text>
        </View>
        <View style={styles.centerRow}>
          <View style={styles.sideOverlay} />
          <View style={styles.focusedContainer}>
             <View style={styles.cornerTL} />
             <View style={styles.cornerTR} />
             <View style={styles.cornerBL} />
             <View style={styles.cornerBR} />
          </View>
          <View style={styles.sideOverlay} />
        </View>
        <View style={styles.bottomOverlay}>
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
            <Ionicons name="close-circle" size={50} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {scanned && (
        <View style={styles.scanAgainButtonContainer}>
             <Button title={'다시 스캔하기'} onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: 'black'
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 40
  },
  centerRow: {
    flexDirection: 'row',
    height: 250,
  },
  sideOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  focusedContainer: {
    width: 250,
    height: 250,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'transparent',
    position: 'relative'
  },
  cornerTL: { position: 'absolute', top: 0, left: 0, width: 20, height: 20, borderTopWidth: 4, borderLeftWidth: 4, borderColor: '#3b82f6' },
  cornerTR: { position: 'absolute', top: 0, right: 0, width: 20, height: 20, borderTopWidth: 4, borderRightWidth: 4, borderColor: '#3b82f6' },
  cornerBL: { position: 'absolute', bottom: 0, left: 0, width: 20, height: 20, borderBottomWidth: 4, borderLeftWidth: 4, borderColor: '#3b82f6' },
  cornerBR: { position: 'absolute', bottom: 0, right: 0, width: 20, height: 20, borderBottomWidth: 4, borderRightWidth: 4, borderColor: '#3b82f6' },
  bottomOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    marginBottom: 30
  },
  scanAgainButtonContainer: {
      position: 'absolute',
      bottom: 100,
      width: '100%',
      paddingHorizontal: 50
  }
});

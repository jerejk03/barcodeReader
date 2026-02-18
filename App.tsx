import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState<boolean>(false)

  const barcodeScanned = ({ data }: BarcodeScanningResult): void => {
    setScanned(true);
    Alert.alert(`Scanned.`, `Barcode: ${data}`)
  }

  if (!permission) return <View />

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Need permission to use the camera</Text>
        <Button onPress={requestPermission} title='grant permission' />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing='back'
        onBarcodeScanned={scanned ? undefined : barcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13'],
        }}
      />
      {scanned && <Button title={'Tap to scan again'} onPress={() => setScanned(false)} />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  button: {

  },
});

import React, { useState } from "react";
import {
  Button,
  SafeAreaView,
  ScrollView,
  Text,
  View,
  Alert,
} from "react-native";
import * as ExpoOpus from "expo-opus";
import type { OpusApplication, OpusSampleRate } from "expo-opus";

export default function App() {
  const [encodedData, setEncodedData] = useState<ArrayBuffer | null>(null);
  const [decodedData, setDecodedData] = useState<ArrayBuffer | null>(null);
  const [supportedRates, setSupportedRates] = useState<number[]>([]);
  const [supportedApps, setSupportedApps] = useState<string[]>([]);

  // Load supported configurations on mount
  React.useEffect(() => {
    try {
      const rates = ExpoOpus.getSupportedSampleRates();
      const apps = ExpoOpus.getSupportedApplications();
      setSupportedRates(rates);
      setSupportedApps(apps);
    } catch (error) {
      console.error("Error loading supported configurations:", error);
    }
  }, []);

  // Generate sample PCM audio data (sine wave)
  const generateSampleAudio = (
    sampleRate: OpusSampleRate,
    channels: 1 | 2,
    durationMs: number = 1000
  ): ArrayBuffer => {
    const sampleCount = Math.floor((sampleRate * durationMs) / 1000);
    const totalSamples = sampleCount * channels;
    const buffer = new ArrayBuffer(totalSamples * 2); // 16-bit samples
    const view = new Int16Array(buffer);

    const frequency = 440; // A4 note
    const amplitude = 32767 * 0.3; // 30% volume to avoid clipping

    for (let i = 0; i < sampleCount; i++) {
      const t = i / sampleRate;
      const sample = Math.sin(2 * Math.PI * frequency * t) * amplitude;
      const sampleValue = Math.round(sample);

      for (let ch = 0; ch < channels; ch++) {
        view[i * channels + ch] = sampleValue;
      }
    }

    return buffer;
  };

  const testEncoding = async () => {
    try {
      console.log("Testing Opus encoding...");

      // Generate 1 second of test audio at 48kHz mono
      const sampleRate: OpusSampleRate = 48000;
      const channels: 1 | 2 = 1;
      const application: OpusApplication = "audio";

      const pcmData = generateSampleAudio(sampleRate, channels, 1000);
      console.log(`Generated ${pcmData.byteLength} bytes of PCM data`);

      const encoded = await ExpoOpus.encode(pcmData, {
        sampleRate,
        channels,
        application,
      });

      setEncodedData(encoded);
      console.log(`Encoded to ${encoded.byteLength} bytes of Opus data`);

      Alert.alert(
        "Encoding Success!",
        `Encoded ${pcmData.byteLength} bytes of PCM to ${encoded.byteLength} bytes of Opus data`
      );
    } catch (error) {
      console.error("Encoding error:", error);
      Alert.alert(
        "Encoding Error",
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  };

  const testDecoding = async () => {
    if (!encodedData) {
      Alert.alert("No Data", "Please encode some data first");
      return;
    }

    try {
      console.log("Testing Opus decoding...");

      const decoded = await ExpoOpus.decode(encodedData, {
        sampleRate: 48000,
        channels: 1,
      });

      setDecodedData(decoded);
      console.log(`Decoded to ${decoded.byteLength} bytes of PCM data`);

      Alert.alert(
        "Decoding Success!",
        `Decoded ${encodedData.byteLength} bytes of Opus to ${decoded.byteLength} bytes of PCM data`
      );
    } catch (error) {
      console.error("Decoding error:", error);
      Alert.alert(
        "Decoding Error",
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  };

  const testRoundTrip = async () => {
    try {
      console.log("Testing full round-trip encoding/decoding...");

      // Generate test data
      const originalPcm = generateSampleAudio(48000, 1, 500);
      console.log(`Original: ${originalPcm.byteLength} bytes`);

      // Encode
      const encoded = await ExpoOpus.encode(originalPcm, {
        sampleRate: 48000,
        channels: 1,
        application: "audio",
      });
      console.log(`Encoded: ${encoded.byteLength} bytes`);

      // Decode
      const decoded = await ExpoOpus.decode(encoded, {
        sampleRate: 48000,
        channels: 1,
      });
      console.log(`Decoded: ${decoded.byteLength} bytes`);

      // Compare sizes (they should be similar, allowing for some Opus padding)
      const compressionRatio = (
        originalPcm.byteLength / encoded.byteLength
      ).toFixed(2);

      Alert.alert(
        "Round-trip Success!",
        `Original: ${originalPcm.byteLength} bytes\n` +
          `Encoded: ${encoded.byteLength} bytes\n` +
          `Decoded: ${decoded.byteLength} bytes\n` +
          `Compression ratio: ${compressionRatio}:1`
      );

      setEncodedData(encoded);
      setDecodedData(decoded);
    } catch (error) {
      console.error("Round-trip error:", error);
      Alert.alert(
        "Round-trip Error",
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.header}>Expo Opus Example</Text>

        <Group name="Supported Configurations">
          <Text style={styles.subheader}>Sample Rates:</Text>
          <Text>{supportedRates.join(", ")} Hz</Text>

          <Text style={styles.subheader}>Applications:</Text>
          <Text>{supportedApps.join(", ")}</Text>
        </Group>

        <Group name="Basic Operations">
          <Button title="Test Encoding" onPress={testEncoding} />

          <View style={styles.spacer} />

          <Button
            title="Test Decoding"
            onPress={testDecoding}
            disabled={!encodedData}
          />

          <View style={styles.spacer} />

          <Button title="Test Round-trip" onPress={testRoundTrip} />
        </Group>

        <Group name="Status">
          <Text>
            Encoded data:{" "}
            {encodedData ? `${encodedData.byteLength} bytes` : "None"}
          </Text>
          <Text>
            Decoded data:{" "}
            {decodedData ? `${decodedData.byteLength} bytes` : "None"}
          </Text>
        </Group>

        <Group name="Instructions">
          <Text style={styles.instructions}>
            1. Tap "Test Encoding" to generate sample audio and encode it to
            Opus format{"\n"}
            2. Tap "Test Decoding" to decode the Opus data back to PCM{"\n"}
            3. Tap "Test Round-trip" to test the complete encode → decode cycle
            {"\n\n"}
            This example generates a 440Hz sine wave (A4 note) and demonstrates
            the Opus codec integration.
          </Text>
        </Group>
      </ScrollView>
    </SafeAreaView>
  );
}

function Group(props: { name: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupHeader}>{props.name}</Text>
      {props.children}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold" as const,
    textAlign: "center" as const,
    marginBottom: 20,
    color: "#333",
  },
  groupHeader: {
    fontSize: 18,
    fontWeight: "600" as const,
    marginBottom: 12,
    color: "#444",
  },
  subheader: {
    fontSize: 14,
    fontWeight: "600" as const,
    marginTop: 8,
    marginBottom: 4,
    color: "#666",
  },
  group: {
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  spacer: {
    height: 12,
  },
  instructions: {
    fontSize: 14,
    lineHeight: 20,
    color: "#666",
  },
};

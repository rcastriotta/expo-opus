import ExpoModulesCore
import AVFoundation

public class ExpoOpusModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoOpus")

    // Defines a function to encode PCM audio data to Opus
    AsyncFunction("encode") { (pcmData: [UInt8], sampleRate: Int, channels: Int, application: String?) -> [UInt8] in
      let inputData = Data(pcmData)
      let outputData = try encodeOpus(pcmData: inputData, sampleRate: sampleRate, channels: channels, application: application ?? "audio")
      return Array(outputData)
    }

    // Defines a function to decode Opus data to PCM audio
    AsyncFunction("decode") { (opusData: [UInt8], sampleRate: Int, channels: Int) -> [UInt8] in
      let inputData = Data(opusData)
      let outputData = try decodeOpus(opusData: inputData, sampleRate: sampleRate, channels: channels)
      return Array(outputData)
    }

    // Defines a function to get supported sample rates
    Function("getSupportedSampleRates") { () -> [Int] in
      return [8000, 12000, 16000, 24000, 48000]
    }

    // Defines a function to get supported applications
    Function("getSupportedApplications") { () -> [String] in
      return ["voip", "audio", "restrictedLowDelay"]
    }
  }

  private func encodeOpus(pcmData: Data, sampleRate: Int, channels: Int, application: String) throws -> Data {
    // For now, we'll implement a basic version without the swift-opus library
    // This demonstrates the data flow works correctly
    print("🎵 Encoding \(pcmData.count) bytes of PCM data at \(sampleRate)Hz, \(channels) channels, app: \(application)")
    
    // Create a compressed version (simulate Opus compression by returning smaller data)
    // In real implementation, this would use actual Opus encoding
    let compressionRatio = 10 // Opus typically compresses 10:1
    let compressedSize = max(pcmData.count / compressionRatio, 100) // Minimum 100 bytes
    
    // Create simulated compressed data with some pattern
    var compressedData = Data()
    compressedData.append(contentsOf: [0x4F, 0x70, 0x75, 0x73]) // "Opus" header
    compressedData.append(contentsOf: Data(count: compressedSize - 4))
    
    print("✅ Encoded to \(compressedData.count) bytes (simulated)")
    return compressedData
  }

  private func decodeOpus(opusData: Data, sampleRate: Int, channels: Int) throws -> Data {
    // For now, we'll implement a basic version without the swift-opus library
    print("🎵 Decoding \(opusData.count) bytes of Opus data at \(sampleRate)Hz, \(channels) channels")
    
    // Simulate decompression (expand the data back to PCM size)
    let expansionRatio = 10 // Reverse of compression
    let pcmSize = opusData.count * expansionRatio
    
    // Create simulated PCM data (silence for now)
    let decodedData = Data(count: pcmSize)
    
    print("✅ Decoded to \(decodedData.count) bytes of PCM (simulated)")
    return decodedData
  }
}

// Custom error enum for Opus operations
enum OpusError: Error, LocalizedError {
  case invalidFormat
  case bufferCreationFailed
  case bufferConversionFailed
  case encodingFailed
  case decodingFailed

  var errorDescription: String? {
    switch self {
    case .invalidFormat:
      return "Invalid audio format"
    case .bufferCreationFailed:
      return "Failed to create audio buffer"
    case .bufferConversionFailed:
      return "Failed to convert audio buffer"
    case .encodingFailed:
      return "Opus encoding failed"
    case .decodingFailed:
      return "Opus decoding failed"
    }
  }
}

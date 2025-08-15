import ExpoModulesCore
import Opus
import AVFoundation

public class ExpoOpusModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoOpus")

    // Defines a function to encode PCM audio data to Opus
    AsyncFunction("encode") { (pcmData: Data, sampleRate: Int, channels: Int, application: String?) -> Data in
      return try encodeOpus(pcmData: pcmData, sampleRate: sampleRate, channels: channels, application: application ?? "audio")
    }

    // Defines a function to decode Opus data to PCM audio
    AsyncFunction("decode") { (opusData: Data, sampleRate: Int, channels: Int) -> Data in
      return try decodeOpus(opusData: opusData, sampleRate: sampleRate, channels: channels)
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
    // Create audio format for the input PCM data
    guard let format = AVAudioFormat(
      standardFormatWithSampleRate: Double(sampleRate),
      channels: AVAudioChannelCount(channels)
    ) else {
      throw OpusError.invalidFormat
    }

    // Convert application string to Opus.Application enum
    let opusApplication: Opus.Application
    switch application.lowercased() {
    case "voip":
      opusApplication = .voip
    case "audio":
      opusApplication = .audio
    case "restrictedlowdelay":
      opusApplication = .restrictedLowDelay
    default:
      opusApplication = .audio
    }

    // Create Opus encoder
    let encoder = try Opus.Encoder(format: format, application: opusApplication)

    // Convert Data to PCM buffer
    let frameCount = pcmData.count / (channels * MemoryLayout<Int16>.size)
    guard let pcmBuffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(frameCount)) else {
      throw OpusError.bufferCreationFailed
    }

    pcmBuffer.frameLength = AVAudioFrameCount(frameCount)

    // Copy PCM data to buffer
    pcmData.withUnsafeBytes { bytes in
      let int16Pointer = bytes.bindMemory(to: Int16.self)
      if let channelData = pcmBuffer.int16ChannelData {
        for channel in 0..<channels {
          for frame in 0..<frameCount {
            channelData[channel][frame] = int16Pointer[frame * channels + channel]
          }
        }
      }
    }

    // Encode to Opus
    var encodedData = Data()
    try encoder.encode(pcmBuffer, to: &encodedData)

    return encodedData
  }

  private func decodeOpus(opusData: Data, sampleRate: Int, channels: Int) throws -> Data {
    // Create audio format for the output PCM data
    guard let format = AVAudioFormat(
      standardFormatWithSampleRate: Double(sampleRate),
      channels: AVAudioChannelCount(channels)
    ) else {
      throw OpusError.invalidFormat
    }

    // Create Opus decoder
    let decoder = try Opus.Decoder(format: format, application: .audio)

    // Decode Opus data
    let decodedBuffer = try decoder.decode(opusData)

    // Convert PCM buffer to Data
    guard let channelData = decodedBuffer.int16ChannelData else {
      throw OpusError.bufferConversionFailed
    }

    let frameCount = Int(decodedBuffer.frameLength)
    var pcmData = Data()

    for frame in 0..<frameCount {
      for channel in 0..<channels {
        let sample = channelData[channel][frame]
        withUnsafeBytes(of: sample) { bytes in
          pcmData.append(contentsOf: bytes)
        }
      }
    }

    return pcmData
  }
}

// Custom error enum for Opus operations
enum OpusError: Error, LocalizedError {
  case invalidFormat
  case bufferCreationFailed
  case bufferConversionFailed

  var errorDescription: String? {
    switch self {
    case .invalidFormat:
      return "Invalid audio format"
    case .bufferCreationFailed:
      return "Failed to create audio buffer"
    case .bufferConversionFailed:
      return "Failed to convert audio buffer"
    }
  }
}

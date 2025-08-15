require 'json'

package = JSON.parse(File.read(File.join(__dir__, '..', 'package.json')))

Pod::Spec.new do |s|
  s.name           = 'ExpoOpus'
  s.version        = package['version']
  s.summary        = package['description']
  s.description    = package['description']
  s.license        = package['license']
  s.author         = package['author']
  s.homepage       = package['homepage']
  s.platforms      = {
    :ios => '15.1',
    :tvos => '15.1'
  }
  s.swift_version  = '5.4'
  s.source         = { git: 'https://github.com/rcastriotta/expo-opus' }
  s.static_framework = false

  s.dependency 'ExpoModulesCore'

  # Swift Package Manager dependency for swift-opus
  if defined?(spm_dependency)
    spm_dependency(s,
      url: 'https://github.com/alta/swift-opus',
      requirement: {kind: 'upToNextMajorVersion', minimumVersion: '0.0.2'},
      products: ['Opus']
    )
  end

  # Swift/Objective-C compatibility
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"
end

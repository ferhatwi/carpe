# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-17

### Added

- A-B clip looping with a persisted global Playback setting (`Loop clips automatically`) and an in-player loop toggle button.
- Confirmation dialog before deleting the active clip from the YouTube player.

### Changed

- Updated Chrome Web Store title, short description, and README copy to highlight timestamps, A-B looping, and Markdown export.

### Fixed

- Blurred trimmer anchor time buttons when clearing the active anchor.

## [1.0.1] - 2026-12-15

### Changed

- Clarified synchronization terminology across settings and locale strings to explicitly distinguish **Chrome Sync** from generic cloud services.
- Updated backup description notes in English and Turkish to remind users to export a JSON backup before uninstalling or reinstalling the extension.

### Fixed

- Fixed clip section highlighter placement on livestreams by projecting against `.ytp-progress-bar` (`aria-valuemin` / `aria-valuemax`) instead of padded `video.duration`, and updating geometry as the live edge advances.

## [1.0.0] - 2026-11-18

### Added

- Initial public release of Carpe.
- Frame-accurate video clipping directly inside the YouTube player interface.
- Clip library dashboard with search, filtering, and video preview capabilities.
- Local-first storage backed by IndexedDB / Chrome local storage with optional Chrome Sync support.
- JSON and Markdown backup import and export.
- English and Turkish internationalization support.

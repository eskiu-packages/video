# Changelog

All notable changes to this package are documented in this file. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- Android: videos pause while the app is in the background and go on after, and a video with sound
  asks for the audio focus, so it no longer plays over other apps or a call.
- iOS: a muted video no longer stops the user's music.

### Fixed

- iOS: a live stream (HLS) gives its size; it could stay at 0.
- Android: changing the video while `use_video_frames` was on could close the app.
- iOS before 17: a URL with spaces or accents opens.

## [0.1.6] - 2026-12-25

### Changed

- Depends on ui 0.9.0.

### Fixed

- `use_video_frames` given another player turns the first one's frames off and the new one's on.
- Web: asking for frames again with another size no longer adds one more loop per picture.
- Android: a VideoView that moves to another place in the tree keeps its picture; a `rate` back to
  1 while paused is applied; a seek before the video is ready is made when it is; a frame lent to
  a handler stays readable when its player closes or changes size.

## [0.1.5]

### Changed

- Depends on ui 0.8.1.

## [0.1.4]

### Changed

- Depends on ui 0.8.0 (and gpu 0.8.0 where used).

## [0.1.3]

### Changed

- Depends on ui 0.7.0.

## [0.1.2]

### Changed

- The package moved to the eskiu-packages organization; the old URL redirects. Depends on ui 0.6.1.

## [0.1.1]

### Changed

- Depends on ui 0.6.0.

## [0.1.0]

### Added

- `use_video(source, VideoOptions)`: a video file, an asset or an HTTP(S) stream in the
  platform's player (AVPlayer on iOS, MediaPlayer on Android, `<video>` on the web and the
  desktop hosts), with its sound. `VideoPlayer` has `status`, `duration`, `width`, `height`,
  `error` (reactive), `position`, `play`, `pause` and `seek`; `VideoOptions` sets autoplay,
  loop, muted, volume and rate. See [docs/playback.md](docs/playback.md).
- `VideoView(Style, *VideoPlayer, VideoFit)`: the platform's own view of a player
  (contain, cover or stretch).
- `use_video_frames(*VideoPlayer, VideoFrameOptions, fn(*VideoFrame))`: decoded frames lent
  by pointer on the UI thread, newest frame wins. `VideoFrame` has the layout of ui-camera's
  `CameraFrame` and gpu's `GpuYuvImage` (NV12 on iOS, `YUV_420_888` layouts on Android, RGBA
  on the web). `VideoFrame_to_rgba`, `video_yuv_coeffs` and `video_yuv_to_rgb` convert on
  the CPU. See [docs/frames.md](docs/frames.md).

### Fixed

- Android: a `VideoView` stayed black while `use_video_frames` was on for its player (the
  `MediaPlayer` has one output, and the frames took it). Each frame is now converted to RGB in
  C and drawn into the view as well, upright, so the view and the frames work together as on
  iOS and the web.

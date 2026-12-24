# StayLit

## Problem

A focus timer is easy to ignore. To keep someone off a distracting app, the software has to notice what is on screen and step in.

A normal Flutter screen cannot do that. StayLit (named Lock In in the source code) does it with Android services written in Kotlin, for focus sessions, daily app limits, blocked websites and short-video feeds.

## Architecture

Flutter and Riverpod run the screens. Firebase handles sign-in, and Firestore stores data such as sessions, limits and blocked content, with offline persistence turned on.

Kotlin does the enforcement. Flutter sends commands over method channels, and the native side sends session events back over an event channel.

Two Android mechanisms watch the device. A foreground service reads usage events to find the current app during a focus session. An accessibility service reads window events and on-screen elements for limits, websites and short videos.

## Decisions

### The session clock lives in Kotlin

The native side owns the timer and saves session state to `SharedPreferences`, so a session can be restored when the app process starts again.

The alternative is a timer in Dart, which keeps all state in one place but ties it to the Flutter side. The native clock's cost is keeping two copies of the state in step.

### Polling during focus sessions

The focus service checks Android's usage events every 1.5 seconds. If the current app is on the session's block list, it records an interruption and brings Lock In back to the front.

Reacting to accessibility events would be faster. Polling needs only usage access, but a blocked app can be visible briefly and the loop keeps waking while a session runs.

### Reading the address bar to block sites

For a fixed list of browsers, the accessibility service reads the address bar. On a blocked address it shows an overlay and tries to leave the page, starting with Android's Back action.

A local VPN filtering DNS could cover more apps, but must handle network traffic correctly. Reading the screen avoids that and depends on each browser's layout instead.

## Hard Part

YouTube Shorts and Instagram Reels sit inside apps that also have legitimate uses, so blocking the whole app is too blunt.

The service looks for known view IDs belonging to the short-video player. For YouTube, if none match, it falls back to other on-screen clues and needs at least two of three to agree. It waits briefly after a scroll, and applies a cooldown so one video does not trigger repeated blocks.

This is a heuristic. An update to either app can rename views and break detection.

A smaller race appears when a session ends. A timer running out and a user pressing End produce the same native event. Flutter sets a flag before a manual end, so the automatic save does not override the screen where the user adds notes.

## Not Done Yet

- There are no automated tests for the blocking logic.
- Daily limits skip system packages by name prefix. The rule is too broad and also skips some ordinary apps.
- Moving from a limited app to an unlimited one can be mistaken for a passing system window, so time may keep counting.
- The Pomodoro session type only counts time, with no work and break cycle.
- A voice assistant built on OpenAI's Realtime API is in the code, but no API key ships with it, so it does not work as committed.
- Older code, including a VPN-based website blocker, is still in the repository but is not part of the current session flow.

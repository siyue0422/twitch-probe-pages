# Twitch Probe · Overview

Twitch Probe is an iOS proof of concept for two flows: returning to the app after Twitch OAuth authorization with PKCE, and switching between two live channels in the official Twitch embedded player.

## Hosted pages

- `index.html` is the test entry point.
- `oauth.html` returns the authorization response to the iOS app after the user selects **返回 App**. The iOS app validates `state` and exchanges the code directly with Twitch using PKCE.
- `player.html` runs the official Twitch player and uses the GitHub Pages hostname as its `parent` domain. The player loads the channel passed in `?channel=`.

The hosted files are static. The repository contains no Client Secret, access token, refresh token, account data, or business backend. The app requests Twitch's `user:read:follows` scope for its authorization check.

## Test criteria

- **Sign-in:** Twitch authorization returns to the iOS app and the PKCE token exchange succeeds.
- **Playback:** two channels that are live produce actual video in the embedded player. Switching from the first channel to the second produces a playback event for the second channel.

[Twitch OAuth documentation](https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/#pkce-enhanced-authorization-code-grant-flow) · [Twitch embedded player documentation](https://dev.twitch.tv/docs/embed/video-and-clips/)

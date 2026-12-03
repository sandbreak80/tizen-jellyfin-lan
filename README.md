# tizen-jellyfin-lan

A TizenBrew module that opens your Jellyfin server's own web app on a Samsung TV.

- **No server address to type.** [TV Stats](https://github.com/sandbreak80/tizen-tv-stats) (1.2.0+) scans the TV's own /24 for Jellyfin on port 8096. It serves the redirect at `http://127.0.0.1:8099/jellyfin`, which this module opens.
- **No password with the remote.** On the sign-in page, the module starts Quick Connect. Approve the code from any signed-in Jellyfin client (Settings, then Quick Connect) or from an automation.
- **A way out.** Back on Jellyfin's home or sign-in screen returns to TizenBrew's module list without killing anything, so TizenBrew's services (TV Stats included) keep running. Back on the module list then exits TizenBrew. Holding Back force-quits, which restarts the services and, in TizenBrew, can drop modules from the list ([reisxd/TizenBrew#111](https://github.com/reisxd/TizenBrew/issues/111)).
- It uses the server's own web client, so its version always matches the server.

Why: jellyfin-web discovers servers only through the native app's `NativeShell.findServers`, and a web page can't send Jellyfin's UDP discovery broadcast. Older TizenBrew Jellyfin builds couldn't reach the server at all on a Tizen 3.0 (2017) set.

Install: TizenBrew, then Module Manager, then **Add GitHub module**, then `sandbreak80/tizen-jellyfin-lan`. TV Stats 1.2.0 also adds it to TizenBrew's module list by itself. Needs TV Stats running.

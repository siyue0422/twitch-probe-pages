const initialChannel = new URLSearchParams(location.search).get("channel") || "";
const validChannel = /^[a-z0-9_]{1,25}$/;

function report(event, channel) {
    window.webkit?.messageHandlers?.twitchProbe?.postMessage({ event, channel });
}

if (location.protocol !== "https:" || !validChannel.test(initialChannel)) {
    document.getElementById("player").textContent = "请通过 HTTPS 打开，并提供有效的 channel 参数。";
} else if (typeof Twitch === "undefined") {
    document.getElementById("player").textContent = "无法加载 Twitch 播放器脚本。";
    report("sdk-error", initialChannel);
} else {
    const player = new Twitch.Player("player", {
        channel: initialChannel, parent: [location.hostname],
        width: "100%", height: "100%", autoplay: false
    });
    let channel = initialChannel;
    player.addEventListener(Twitch.Player.READY, () => report("ready", channel));
    player.addEventListener(Twitch.Player.PLAYING, () => report("playing", player.getChannel() || channel));
    player.addEventListener(Twitch.Player.OFFLINE, () => report("offline", player.getChannel() || channel));
    player.addEventListener(Twitch.Player.PLAYBACK_BLOCKED, () => report("blocked", player.getChannel() || channel));
    window.selectChannel = function (next) {
        if (!validChannel.test(next)) return false;
        channel = next;
        player.setChannel(next);
        report("selected", next);
        return true;
    };
}

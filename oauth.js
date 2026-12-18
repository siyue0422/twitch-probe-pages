const params = new URLSearchParams(window.location.search);
history.replaceState(null, "", window.location.pathname);

const state = params.getAll("state");
const code = params.getAll("code");
const error = params.getAll("error");
const status = document.getElementById("status");
const openApp = document.getElementById("open-app");

if (state.length === 1 && /^[a-zA-Z0-9_-]{43}$/.test(state[0]) &&
    ((code.length === 1 && code[0].length > 0 && error.length === 0) ||
     (error.length === 1 && error[0].length > 0 && code.length === 0))) {
    const target = new URL("twitchprobe://oauth/callback");
    target.searchParams.set("state", state[0]);
    if (code.length === 1) target.searchParams.set("code", code[0]);
    if (error.length === 1) target.searchParams.set("error", error[0]);
    status.textContent = "点击返回 App，完成这次授权验证。";
    openApp.href = target.href;
    openApp.hidden = false;
} else {
    status.textContent = "缺少有效的 Twitch 回调参数，请从 App 重新发起授权。";
}

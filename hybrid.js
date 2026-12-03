window.Hybrid = {
    isApp: function() {
        return typeof window.AndroidBridge !== 'undefined';
    },
    toast: function(msg) {
        if (this.isApp()) window.AndroidBridge.showToast(String(msg));
        else alert(msg);
    },
    vibrate: function(ms = 100) {
        if (this.isApp()) window.AndroidBridge.vibrate(Number(ms));
        else if (navigator.vibrate) navigator.vibrate(ms);
    },
    share: function(title, text) {
        if (this.isApp()) window.AndroidBridge.share(String(title), String(text));
        else if (navigator.share) navigator.share({ title: title, text: text });
    },
    alert: function(title, msg) {
        if (this.isApp()) window.AndroidBridge.showAlert(String(title), String(msg));
        else alert(title + "\n" + msg);
    }
};

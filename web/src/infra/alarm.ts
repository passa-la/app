const timers = new Map<string, number>()

const show = async (title: string, body: string) => {
    const worker = await navigator.serviceWorker?.getRegistration()
    if (worker) return worker.showNotification(title, { body, tag: title })
    new Notification(title, { body, tag: title })
}

export const alarm = {
    async ready() {
        if (!('Notification' in window)) return false
        await navigator.serviceWorker?.register('/sw.js').catch(() => undefined)
        if (Notification.permission === 'granted') return true
        return (await Notification.requestPermission()) === 'granted'
    },

    set(id: string, at: number, title: string, body: string) {
        alarm.cancel(id)
        const wait = at - Date.now()
        if (wait <= 0) return
        timers.set(
            id,
            window.setTimeout(() => {
                timers.delete(id)
                void show(title, body)
            }, wait),
        )
    },

    cancel(id: string) {
        clearTimeout(timers.get(id))
        timers.delete(id)
    },
}

export type Fix = { lat: number; lon: number }

const options = { enableHighAccuracy: true, timeout: 15000 }

export const sense = {
    async granted() {
        const state = await navigator.permissions?.query({ name: 'geolocation' }).catch(() => null)
        return state?.state === 'granted'
    },

    ask() {
        return new Promise<boolean>((done) =>
            navigator.geolocation.getCurrentPosition(
                () => done(true),
                (e) => done(e.code !== e.PERMISSION_DENIED),
                options,
            ),
        )
    },

    watch(on: (f: Fix) => void) {
        const id = navigator.geolocation.watchPosition((p) => on({ lat: p.coords.latitude, lon: p.coords.longitude }), () => undefined, options)
        return () => navigator.geolocation.clearWatch(id)
    },
}

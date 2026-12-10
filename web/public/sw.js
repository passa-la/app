self.addEventListener('notificationclick', (event) => {
    event.notification.close()
    event.waitUntil(
        self.clients.matchAll({ type: 'window' }).then((all) => (all.length ? all[0].focus() : self.clients.openWindow('/search'))),
    )
})

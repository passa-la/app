import { Find } from './cases/find.ts'
import { Lookup } from './cases/lookup.ts'
import { Search } from './cases/search.ts'
import { Show } from './cases/show.ts'
import { Trip } from './cases/trip.ts'
import type { Net } from './data/net.ts'
import { Direct } from './domain/transit/direct.ts'
import { Nearby } from './domain/transit/nearby.ts'
import { Timetable } from './domain/transit/timetable.ts'
import { area } from './infra/area.ts'
import { Osrm } from './infra/osrm.ts'
import { Photon } from './infra/photon.ts'

export type Kit = {
    net: Net
    find: Find
    lookup: Lookup
    search: Search
    show: Show
    trip: Trip
    walker: Osrm
}

export const kit = (net: Net): Kit => ({
    net,
    find: new Find(net),
    lookup: new Lookup(new Photon(), area),
    search: new Search(new Nearby(net)),
    show: new Show(net, new Timetable(net)),
    trip: new Trip(new Direct(net)),
    walker: new Osrm(),
})

export type EventAddOptions = boolean | AddEventListenerOptions

export type EventCallback<E extends Event = Event> = (e: E) => void

export type EventElement = HTMLElement | Document | Window

export type EventRemoveOptions = boolean | EventListenerOptions

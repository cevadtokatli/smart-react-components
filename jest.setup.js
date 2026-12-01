const { TextDecoder, TextEncoder } = require('util')

// Some dependencies (e.g. react-router) need these, but jsdom doesn't provide them.
Object.assign(global, { TextDecoder, TextEncoder })

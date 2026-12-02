import { render } from '@testing-library/react'
import React from 'react'
import MarkerElement from './Marker'

describe('<Marker />', () => {
  it('should render marker element', () => {
    const screen = render(<svg><MarkerElement /></svg>)
    expect(screen.container.querySelector('marker')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import PolylineElement from './Polyline'

describe('<Polyline />', () => {
  it('should render polyline element', () => {
    const screen = render(<svg><PolylineElement /></svg>)
    expect(screen.container.querySelector('polyline')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import MapElement from './Map'

describe('<Map />', () => {
  it('should render map element', () => {
    const screen = render(<MapElement />)
    expect(screen.container.querySelector('map')).toBeTruthy()
  })
})

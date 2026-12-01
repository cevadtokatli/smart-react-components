import { render } from '@testing-library/react'
import React from 'react'
import PolygonElement from './Polygon'

describe('<Polygon />', () => {
  it('should render polygon element', () => {
    const screen = render(<svg><PolygonElement /></svg>)
    expect(screen.container.querySelector('polygon')).toBeTruthy()
  })
})

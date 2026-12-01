import { render } from '@testing-library/react'
import React from 'react'
import FigureElement from './Figure'

describe('<Figure />', () => {
  it('should render figure element', () => {
    const screen = render(<FigureElement />)
    expect(screen.container.querySelector('figure')).toBeTruthy()
  })
})

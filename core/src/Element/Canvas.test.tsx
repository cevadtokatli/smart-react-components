import { render } from '@testing-library/react'
import React from 'react'
import CanvasElement from './Canvas'

describe('<Canvas />', () => {
  it('should render canvas element', () => {
    const screen = render(<CanvasElement />)
    expect(screen.container.querySelector('canvas')).toBeTruthy()
  })
})

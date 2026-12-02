import { render } from '@testing-library/react'
import React from 'react'
import ImageElement from './Image'

describe('<Image />', () => {
  it('should render image element', () => {
    const screen = render(<svg><ImageElement /></svg>)
    expect(screen.container.querySelector('image')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import IElement from './I'

describe('<I />', () => {
  it('should render i element', () => {
    const screen = render(<IElement />)
    expect(screen.container.querySelector('i')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import BrElement from './Br'

describe('<Br />', () => {
  it('should render br element', () => {
    const screen = render(<BrElement />)
    expect(screen.container.querySelector('br')).toBeTruthy()
  })
})

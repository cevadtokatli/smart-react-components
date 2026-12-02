import { render } from '@testing-library/react'
import React from 'react'
import UlElement from './Ul'

describe('<Ul />', () => {
  it('should render ul element', () => {
    const screen = render(<UlElement />)
    expect(screen.container.querySelector('ul')).toBeTruthy()
  })
})

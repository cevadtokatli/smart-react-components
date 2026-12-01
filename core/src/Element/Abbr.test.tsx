import { render } from '@testing-library/react'
import React from 'react'
import AbbrElement from './Abbr'

describe('<Abbr />', () => {
  it('should render abbr element', () => {
    const screen = render(<AbbrElement />)
    expect(screen.container.querySelector('abbr')).toBeTruthy()
  })
})

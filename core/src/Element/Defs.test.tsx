import { render } from '@testing-library/react'
import React from 'react'
import DefsElement from './Defs'

describe('<Defs />', () => {
  it('should render defs element', () => {
    const screen = render(<svg><DefsElement /></svg>)
    expect(screen.container.querySelector('defs')).toBeTruthy()
  })
})

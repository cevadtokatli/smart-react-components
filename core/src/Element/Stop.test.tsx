import { render } from '@testing-library/react'
import React from 'react'
import StopElement from './Stop'

describe('<Stop />', () => {
  it('should render stop element', () => {
    const screen = render(<svg><StopElement /></svg>)
    expect(screen.container.querySelector('stop')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import LineElement from './Line'

describe('<Line />', () => {
  it('should render line element', () => {
    const screen = render(<svg><LineElement /></svg>)
    expect(screen.container.querySelector('line')).toBeTruthy()
  })
})

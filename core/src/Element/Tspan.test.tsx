import { render } from '@testing-library/react'
import React from 'react'
import TspanElement from './Tspan'

describe('<Tspan />', () => {
  it('should render tspan element', () => {
    const screen = render(<svg><TspanElement /></svg>)
    expect(screen.container.querySelector('tspan')).toBeTruthy()
  })
})

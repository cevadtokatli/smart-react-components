import { render } from '@testing-library/react'
import React from 'react'
import SampElement from './Samp'

describe('<Samp />', () => {
  it('should render samp element', () => {
    const screen = render(<SampElement />)
    expect(screen.container.querySelector('samp')).toBeTruthy()
  })
})

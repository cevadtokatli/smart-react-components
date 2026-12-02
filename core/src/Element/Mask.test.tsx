import { render } from '@testing-library/react'
import React from 'react'
import MaskElement from './Mask'

describe('<Mask />', () => {
  it('should render mask element', () => {
    const screen = render(<svg><MaskElement /></svg>)
    expect(screen.container.querySelector('mask')).toBeTruthy()
  })
})

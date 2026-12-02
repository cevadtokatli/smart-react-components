import { render } from '@testing-library/react'
import React from 'react'
import PathElement from './Path'

describe('<Path />', () => {
  it('should render path element', () => {
    const screen = render(<svg><PathElement /></svg>)
    expect(screen.container.querySelector('path')).toBeTruthy()
  })
})

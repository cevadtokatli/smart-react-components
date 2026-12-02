import { render } from '@testing-library/react'
import React from 'react'
import BdiElement from './Bdi'

describe('<Bdi />', () => {
  it('should render bdi element', () => {
    const screen = render(<BdiElement />)
    expect(screen.container.querySelector('bdi')).toBeTruthy()
  })
})

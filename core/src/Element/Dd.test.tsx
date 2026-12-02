import { render } from '@testing-library/react'
import React from 'react'
import DdElement from './Dd'

describe('<Dd />', () => {
  it('should render dd element', () => {
    const screen = render(<DdElement />)
    expect(screen.container.querySelector('dd')).toBeTruthy()
  })
})

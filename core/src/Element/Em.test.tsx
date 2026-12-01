import { render } from '@testing-library/react'
import React from 'react'
import EmElement from './Em'

describe('<Em />', () => {
  it('should render em element', () => {
    const screen = render(<EmElement />)
    expect(screen.container.querySelector('em')).toBeTruthy()
  })
})

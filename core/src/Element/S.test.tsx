import { render } from '@testing-library/react'
import React from 'react'
import SElement from './S'

describe('<S />', () => {
  it('should render s element', () => {
    const screen = render(<SElement />)
    expect(screen.container.querySelector('s')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import SubElement from './Sub'

describe('<Sub />', () => {
  it('should render sub element', () => {
    const screen = render(<SubElement />)
    expect(screen.container.querySelector('sub')).toBeTruthy()
  })
})

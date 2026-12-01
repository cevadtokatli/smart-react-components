import { render } from '@testing-library/react'
import React from 'react'
import ThElement from './Th'

describe('<Th />', () => {
  it('should render th element', () => {
    const screen = render(<table><thead><tr><ThElement /></tr></thead></table>)
    expect(screen.container.querySelector('th')).toBeTruthy()
  })
})

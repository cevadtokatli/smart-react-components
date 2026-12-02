import { render } from '@testing-library/react'
import React from 'react'
import ColgroupElement from './Colgroup'

describe('<Colgroup />', () => {
  it('should render colgroup element', () => {
    const screen = render(<table><ColgroupElement /></table>)
    expect(screen.container.querySelector('colgroup')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import AddressElement from './Address'

describe('<Address />', () => {
  it('should render address element', () => {
    const screen = render(<AddressElement />)
    expect(screen.container.querySelector('address')).toBeTruthy()
  })
})

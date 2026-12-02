import { render } from '@testing-library/react'
import React from 'react'
import WbrElement from './Wbr'

describe('<Wbr />', () => {
  it('should render wbr element', () => {
    const screen = render(<WbrElement />)
    expect(screen.container.querySelector('wbr')).toBeTruthy()
  })
})

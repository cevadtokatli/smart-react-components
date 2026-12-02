import { render } from '@testing-library/react'
import React from 'react'
import DtElement from './Dt'

describe('<Dt />', () => {
  it('should render dt element', () => {
    const screen = render(<DtElement />)
    expect(screen.container.querySelector('dt')).toBeTruthy()
  })
})

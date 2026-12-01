import { render } from '@testing-library/react'
import React from 'react'
import DataElement from './Data'

describe('<Data />', () => {
  it('should render data element', () => {
    const screen = render(<DataElement />)
    expect(screen.container.querySelector('data')).toBeTruthy()
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import DatalistElement from './Datalist'

describe('<Datalist />', () => {
  it('should render datalist element', () => {
    const screen = render(<DatalistElement />)
    expect(screen.container.querySelector('datalist')).toBeTruthy()
  })
})

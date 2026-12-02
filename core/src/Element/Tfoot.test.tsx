import { render } from '@testing-library/react'
import React from 'react'
import TfootElement from './Tfoot'

describe('<Tfoot />', () => {
  it('should render tfoot element', () => {
    const screen = render(<table><TfootElement /></table>)
    expect(screen.container.querySelector('tfoot')).toBeTruthy()
  })
})

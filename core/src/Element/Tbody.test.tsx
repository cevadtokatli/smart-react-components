import { render } from '@testing-library/react'
import React from 'react'
import TbodyElement from './Tbody'

describe('<Tbody />', () => {
  it('should render tbody element', () => {
    const screen = render(<table><TbodyElement /></table>)
    expect(screen.container.querySelector('tbody')).toBeTruthy()
  })
})

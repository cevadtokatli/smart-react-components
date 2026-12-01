import { render } from '@testing-library/react'
import React from 'react'
import TdElement from './Td'

describe('<Td />', () => {
  it('should render td element', () => {
    const screen = render(<table><tbody><tr><TdElement /></tr></tbody></table>)
    expect(screen.container.querySelector('td')).toBeTruthy()
  })
})

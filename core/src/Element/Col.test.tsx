import { render } from '@testing-library/react'
import React from 'react'
import ColElement from './Col'

describe('<Col />', () => {
  it('should render col element', () => {
    const screen = render(<table><colgroup><ColElement /></colgroup></table>)
    expect(screen.container.querySelector('col')).toBeTruthy()
  })
})

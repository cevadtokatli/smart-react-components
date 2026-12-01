import { render } from '@testing-library/react'
import React from 'react'
import ForeignObjectElement from './ForeignObject'

describe('<ForeignObject />', () => {
  it('should render foreignObject element', () => {
    const screen = render(<svg><ForeignObjectElement /></svg>)
    expect(screen.container.querySelector('foreignObject')).toBeTruthy()
  })
})

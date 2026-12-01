import { render } from '@testing-library/react'
import React from 'react'
import ArticleElement from './Article'

describe('<Article />', () => {
  it('should render article element', () => {
    const screen = render(<ArticleElement />)
    expect(screen.container.querySelector('article')).toBeTruthy()
  })
})

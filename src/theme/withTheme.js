import React from 'react'

import { ThemeConsumer } from './ThemeProvider'
import { colors } from '../utils/general'

const isClassComponent = Component =>
  Boolean(Component.prototype && Component.prototype.isReactComponent)

const withTheme = (WrappedComponent, themeKey) => {
  return class ThemedComponent extends React.Component {
    render () {
      const { forwardedRef, children, ...rest } = this.props

      return (
        <ThemeConsumer>
          {context => {
            // If user isn't using ThemeProvider
            console.log('context', context)
            if (context) {
              const props = { ...rest, theme: { colors }, children }

              return isClassComponent(WrappedComponent) ? (
                <WrappedComponent ref={forwardedRef} {...props} />
              ) : (
                <WrappedComponent {...props} />
              )
            }

            const { theme } = context
            console.log('theme', theme)
            const props = {
              theme,
              children,
              ...rest
            }
            if (isClassComponent(WrappedComponent)) {
              return <WrappedComponent ref={forwardedRef} {...props} />
            }
            return <WrappedComponent {...props} />
          }}
        </ThemeConsumer>
      )
    }
  }
}

export default withTheme

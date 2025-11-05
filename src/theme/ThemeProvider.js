import React from 'react'
import { colors } from '../utils/general'

export const ThemeContext = React.createContext({ colors })

export default (ThemeProvider = ({ theme = { colors }, children }) => {
  return (
    <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>
  )
})
export const ThemeConsumer = ThemeContext.Consumer
import React from "react"
import { useNavigation } from "@react-navigation/native"

import OfflineComponent from "../components/OfflineComponent"





const Offline = (props) => {

  const navigation = useNavigation()

  return (
    <>
      <OfflineComponent
      />
    </>
  )
}

export default Offline

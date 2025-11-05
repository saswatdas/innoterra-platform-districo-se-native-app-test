import React from 'react'
import { useNavigation } from "@react-navigation/native";
import DocumentHandler from '../components/sub_components/DocumentHandler'

const DocumentUploadHandler = (props) => {

  const navigation = useNavigation()
  
  const prevScreen = props.route.params.prevScreen
  const type = props.route.params.type

  const documentHandler = data => {
    navigation.navigate(prevScreen, { imageData: data })
  }
  return (
    <DocumentHandler
      onCapture={documentHandler}
      type={type}
      //resizeImage
    />
  )
}

export default DocumentUploadHandler
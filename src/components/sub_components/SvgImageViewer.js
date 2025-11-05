import * as React from 'react';
import {View} from 'react-native';
import {SvgWithCssUri} from 'react-native-svg';
import globalStyles from '../../config/globalStyles';

const SvgImageViewer = props => {
  const {LocalIcon, path, width, style, height} = props;
  return (
    <View style={[globalStyles.centeredContent, style]}>
      {LocalIcon ? (
        <LocalIcon width={width} height={height} />
      ) : path && path.includes('.svg') ? (
        <SvgWithCssUri width={width} height={height} uri={path} />
      ) : null}
    </View>
  );
};

export default SvgImageViewer;
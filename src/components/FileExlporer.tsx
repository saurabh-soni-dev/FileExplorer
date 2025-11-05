import { View, Text, StyleSheet, Image } from 'react-native';
import React, { FC } from 'react';
import { folderIcon } from '../assets';

interface IFileExpProps {
  data: any;
}

const FileExlporer: FC<IFileExpProps> = ({ data }) => {
  return (
    <View>
      <View style={styles.rootContainer}>
        <Image style={styles.folderIcon} source={folderIcon} />
        <Text
          style={styles.titleText}
          numberOfLines={1}
          allowFontScaling={false}
        >
          {data?.root?.name?.charAt(0)?.toUpperCase() +
            data?.root?.name?.slice(1)}
        </Text>
      </View>

      <View>
        {data?.data?.map((file: any) => (
          <View style={styles.dataContainer}>
            <Text>{file?.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default FileExlporer;

const styles = StyleSheet.create({
  rootContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  folderIcon: {
    height: 25,
    width: 25,
    marginRight: 8,
  },
  titleText: {
    fontSize: 18,
  },
  dataContainer: {
    marginLeft: 0,
  },
});

import { View } from 'react-native';
import SkeletonItem from './SkeletonItem';

const VisitasSkeleton = () => {
    return (
        <>
            <View style={{ flexDirection: 'row', marginTop: 20, marginLeft: 5 }}>

                <View>
                    <SkeletonItem width={35} height={35} borderRadius={50} />
                    <SkeletonItem width={30} height={8} borderRadius={8} marginTop={5} />
                    <SkeletonItem width={40} height={8} borderRadius={8} marginTop={5} />
                    <SkeletonItem width={50} height={8} borderRadius={8} marginTop={5} />
                </View>

                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={-10} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />

                <View>
                    <SkeletonItem width={35} height={35} borderRadius={50} marginLeft={5} />
                    <SkeletonItem width={30} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={40} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={50} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                </View>

                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={-10} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />

                <View>
                    <SkeletonItem width={35} height={35} borderRadius={50} marginLeft={5} />
                    <SkeletonItem width={30} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={40} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={50} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                </View>

                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={-10} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />

                <View>
                    <SkeletonItem width={35} height={35} borderRadius={50} marginLeft={5} />
                    <SkeletonItem width={30} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={40} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={50} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                </View>

                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={-10} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />
                <SkeletonItem width={6} height={6} borderRadius={50} marginLeft={2} marginTop={15} />

                <View>
                    <SkeletonItem width={35} height={35} borderRadius={50} marginLeft={5} />
                    <SkeletonItem width={30} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={40} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                    <SkeletonItem width={50} height={8} borderRadius={8} marginTop={5} marginLeft={5} />
                </View>

            </View>
            <View style={{ marginTop: 40 }}>
                <SkeletonItem width={'100%'} height={400} borderRadius={8} />
            </View>
        </>
    );
};

export default VisitasSkeleton;
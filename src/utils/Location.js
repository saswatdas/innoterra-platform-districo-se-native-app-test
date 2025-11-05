import Geolocation from 'react-native-geolocation-service'
import {
    Alert,
    Linking,
    PermissionsAndroid,
    Dimensions,
    PixelRatio,
} from 'react-native';

export const getLocation = (cb, options = {}) => {
    const { setIsLocationFaked } = options
    let highAccuracySuccess = false
    let highAccuracyError = false
    const highAccuracy =
        !options || options.highAccuracy === undefined
            ? true
            : options.highAccuracy
    const timeout =
        !options || options.timeout === undefined ? 10000 : options.timeout

    const getLowAccuracyPosition = () => {
        console.log('REQUESTING POSITION', 'HIGH ACCURACY FALSE')
        Geolocation.getCurrentPosition(
            position => {
                console.log('POSITION NETWORK OK', position)
                if (!position.mocked) {
                    cb(position.coords)
                } else {
                    if (setIsLocationFaked) {
                        setIsLocationFaked(true)
                    }
                }
            },
            error => {
                console.log(error)
            },
            {
                enableHighAccuracy: false,
                timeout: 15000,
                maxAge: 10000
            }
        )
    }

    if (highAccuracy) {
        console.log('REQUESTING POSITION', 'HIGH ACCURACY TRUE')
        const watchId = Geolocation.watchPosition(
            position => {
                // location retrieved
                highAccuracySuccess = true
                Geolocation.clearWatch(watchId)
                if (!position.mocked) {
                    cb(position.coords)
                } else {
                    if (setIsLocationFaked) {
                        setIsLocationFaked(true)
                    }
                }

            },
            error => {
                console.log(error)
                highAccuracyError = true
                Geolocation.clearWatch(watchId)
                getLowAccuracyPosition()
            },
            {
                enableHighAccuracy: true,
                timeout: 20000,
                maxAge: 0,
                distanceFilter: 1
            }
        )

        setTimeout(() => {
            if (!highAccuracySuccess && !highAccuracyError) {
                getLowAccuracyPosition()
            }
        }, timeout)
    }
}

export const getLocation1 = (cb, options = {}) => {
    const { setIsLocationFaked } = options
    let highAccuracySuccess = false
    let highAccuracyError = false
    const highAccuracy =
        !options || options.highAccuracy === undefined
            ? true
            : options.highAccuracy
    const timeout =
        !options || options.timeout === undefined ? 10000 : options.timeout

    const getLowAccuracyPosition = () => {
        console.log('REQUESTING POSITION', 'HIGH ACCURACY FALSE')
        Geolocation.getCurrentPosition(
            position => {
                console.log('POSITION NETWORK OK', position)
                if (!position.mocked) {
                    cb(position)
                } else {
                    if (setIsLocationFaked) {
                        setIsLocationFaked(true)
                    }
                }
            },
            error => {
                console.log(error)
            },
            {
                enableHighAccuracy: false,
                timeout: 15000,
                maxAge: 10000
            }
        )
    }

    if (highAccuracy) {
        console.log('REQUESTING POSITION', 'HIGH ACCURACY TRUE')
        const watchId = Geolocation.watchPosition(
            position => {
                // location retrieved
                highAccuracySuccess = true
                Geolocation.clearWatch(watchId)
                if (!position.mocked) {
                    cb(position)
                } else {
                    if (setIsLocationFaked) {
                        setIsLocationFaked(true)
                    }
                }

            },
            error => {
                console.log(error)
                highAccuracyError = true
                Geolocation.clearWatch(watchId)
                getLowAccuracyPosition()
            },
            {
                enableHighAccuracy: true,
                timeout: 20000,
                maxAge: 0,
                distanceFilter: 1
            }
        )

        setTimeout(() => {
            if (!highAccuracySuccess && !highAccuracyError) {
                getLowAccuracyPosition()
            }
        }, timeout)
    }
}


export const requestLocationPermission = (setLocationPremission) => {
    try {
        const grantedLocation = PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ).then(granted => {

            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                setLocationPremission(true)
            }

            if (granted === 'never_ask_again') {
                //openSettingsPopup('location')
                Linking.openSettings('location');
                setLocationPremission(false)
            }
        })
        // const grantedCoarseLocation = await PermissionsAndroid.request(
        //     PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        // );

        // if (
        //     grantedLocation === PermissionsAndroid.RESULTS.GRANTED
        //     //  &&
        //     // grantedCoarseLocation === PermissionsAndroid.RESULTS.GRANTED
        // ) {
        //     setLocationPremission(true)
        // }
        // if (
        //     grantedLocation === 'never_ask_again' ||
        //     grantedCoarseLocation === 'never_ask_again'
        // ) {
        //     openSettingsPopup('location');
        // }
        // // return setLocationPremission(false);
    } catch (error) {
        console.warn(error);
        return false;
    }
}

export const getRegionForCoordinates = (lat, lon) => {
    // Initial values
    const latitudeDelta = 0.0922 // 0.004757
    const longitudeDelta = 0.0421 // 0.006866

    const coef = latitudeDelta / longitudeDelta // always the same no matter your zoom

    // Find zoom level
    const zoomLvlCalculated = Math.log(360 / longitudeDelta) / Math.LN2
    console.log(zoomLvlCalculated) // 15.678167523696594

    const power = Math.log2(360) - zoomLvlCalculated

    // Find longitudeDelta based on the found zoom
    const longitudeDeltaCalculated = Math.pow(2, power)
    console.log(longitudeDeltaCalculated)// 0.006865999999999988 which is the same like the initial longitudeDelta, if we omit the floating point calc difference

    // Find the latitudeDelta with the coefficient
    const latitudeDeltaCalculated = longitudeDeltaCalculated * coef
    console.log(latitudeDeltaCalculated) // 0.004756999999999992 which is the same like the initial latitudeDelta, if we omit the floating point calc di

    return {
        latitude: lat,
        longitude: lon,
        latitudeDelta: latitudeDeltaCalculated,
        longitudeDelta: longitudeDeltaCalculated
    }
}
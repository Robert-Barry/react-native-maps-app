import MapView from "react-native-maps";

const MapScreen = () => {

    return (
        <MapView
            style={{ flex: 1 }}
            initialRegion={{
                latitude: 40.4475,
                longitude: -80.0072,
                latitudeDelta: .06,
                longitudeDelta: .06
            }}
        />
    );
}

export default MapScreen;
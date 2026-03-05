import MapView from "react-native-maps";
import { Marker } from 'react-native-maps';

const MapScreen = () => {
    let region = {
        latitude: 40.4475,
        longitude: -80.0072,
        latitudeDelta: .06,
        longitudeDelta: .06
    }

    let markers =[ 
        {
            latlng: {
                latitude: 40.4475,
                longitude: -80.0072,
            },
            title: 'PNC Park',
            description: 'Home of the Pittsburgh Pirates.',
            icon: require('.././assets/pirates.png')
        },
        {
            latlng: {
                latitude: 40.4468,
                longitude: -80.0158,
            },
            title: 'Acrisure Stadium',
            description: 'Home of the Pittsburgh Steelers'
        }
    ];

    return (
        <MapView
            style={{ flex: 1 }}
            initialRegion={region}
        >
            {markers.map((marker, index) => (
                <Marker
                    key={index}
                    coordinate={marker.latlng}
                    title={marker.title}
                    description={marker.description}
                    image={marker.icon}
                />
            ))}
        </MapView>
    );
}

export default MapScreen;
const stations = {

    type: "FeatureCollection",

    features: [

        {
            type: "Feature",
            id: 101,

            geometry: {
                type: "Point",
                coordinates: [46.3687, 38.0105]
            },

            properties: {
                name: "El Goli",
                availableBikes: 12,
                isActive: true
            }
        },

        {
            type: "Feature",
            id: 102,

            geometry: {
                type: "Point",
                coordinates: [46.2919, 38.0800]
            },

            properties: {
                name: "Valiasr",
                availableBikes: 0,
                isActive: true
            }
        },

        {
            type: "Feature",
            id: 103,

            geometry: {
                type: "Point",
                coordinates: [46.2500, 38.0600]
            },

            properties: {
                name: "University",
                availableBikes: 8,
                isActive: false
            }
        },

        {
            type: "Feature",
            id: 104,

            geometry: {
                type: "Point",
                coordinates: [46.2350, 38.1330]
            },

            properties: {
                name: "Airport",
                availableBikes: 17,
                isActive: true
            }
        }

    ]
};


function filterByBoundingBox(collection, bbox) {

    const [west, south, east, north] = bbox;

    return collection.features.filter(feature => {

        const [
            longitude,
            latitude
        ] = feature.geometry.coordinates;

        return (
            longitude >= west &&
            longitude <= east &&
            latitude >= south &&
            latitude <= north
        );

    });
}


const activeStations = stations.features.filter(
    feature => feature.properties?.isActive === true
);

const stationNames = stations.features.map(
    feature => feature.properties?.name
);

const totalBicycles = stations.features.reduce(
    (total, feature) => {

        const bicycles =
            feature.properties?.availableBikes ?? 0;

        return total + bicycles;

    },
    0
);

const selectedStation = stations.features.find(
    feature => feature.id === 102
);

const bbox = [
    46.24,
    38.05,
    46.35,
    38.10
];

const selectedFeatures = filterByBoundingBox(
    stations,
    bbox
);

const enrichedStations = {

    ...stations,

    features: stations.features.map(feature => {

        const bicycles =
            feature.properties?.availableBikes ?? 0;

        return {

            ...feature,

            properties: {

                ...feature.properties,

                hasBicycles: bicycles > 0

            }

        };

    })

};

function generateReport(collection) {

    const features = collection.features ?? [];

    const totalStations = features.length;

    const activeCount = features.filter(
        feature => feature.properties?.isActive === true
    ).length;

    const totalBicycles = features.reduce(
        (sum, feature) => {

            return sum +
                (feature.properties?.availableBikes ?? 0);

        },
        0
    );

    const averageBicycles = totalStations > 0
        ? totalBicycles / totalStations
        : 0;

    return {

        totalStations,

        activeCount,

        inactiveCount: totalStations - activeCount,

        totalBicycles,

        averageBicycles

    };
}

console.log(
    generateReport(enrichedStations)
);


console.log(activeStations);
console.log(stationNames);
console.log(totalBicycles);
console.log(selectedStation);
console.log(selectedFeatures);


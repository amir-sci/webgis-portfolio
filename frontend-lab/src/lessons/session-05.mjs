// 1. Parse and validate a coordinate value

function parseCoordinate(value, label) {

    if (
        typeof value !== "number" &&
        typeof value !== "string"
    ) {
        return {
            valid: false,
            error: `${label} must be a number`
        };
    }

    if (
        typeof value === "string" &&
        value.trim() === ""
    ) {
        return {
            valid: false,
            error: `${label} cannot be empty`
        };
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return {
            valid: false,
            error: `${label} is not valid`
        };
    }

    return {
        valid: true,
        value: number
    };
}


// 2. Create a coordinate validator using Closure

function createCoordinateValidator(
    minLat = -90,
    maxLat = 90,
    minLon = -180,
    maxLon = 180
) {

    return function validateCoordinates(latitude, longitude) {

        const lat = parseCoordinate(latitude, "Latitude");

        const lon = parseCoordinate(longitude, "Longitude");

        if (!lat.valid || !lon.valid) {

            return {
                valid: false,
                errors: [
                    ...(!lat.valid ? [lat.error] : []),
                    ...(!lon.valid ? [lon.error] : [])
                ]
            };
        }

        if (
            lat.value < minLat ||
            lat.value > maxLat ||
            lon.value < minLon ||
            lon.value > maxLon
        ) {

            return {
                valid: false,
                errors: ["Coordinates outside allowed bounds"]
            };
        }

        return {
            valid: true,

            feature: {
                type: "Feature",

                geometry: {
                    type: "Point",

                    coordinates: [
                        lon.value,
                        lat.value
                    ]
                },

                properties: {
                    validated: true
                }
            }
        };
    };
}


// 3. Create independent validators

const globalValidator = createCoordinateValidator();

const regionalValidator = createCoordinateValidator(
    37,
    39,
    45,
    48
);


// 4. Station dataset

const stations = [

    {
        name: "El Goli",
        latitude: "38.0105",
        longitude: "46.3687"
    },

    {
        name: "Central Station",
        latitude: "38.08",
        longitude: "46.29"
    },

    {
        name: "Invalid Station",
        latitude: "120",
        longitude: "46.29"
    }
];


// 5. Use a Callback to process stations

stations.forEach(function(station) {

    const result = globalValidator(
        station.latitude,
        station.longitude
    );

    console.log("Station:", station.name);

    console.log("Validation:", result.valid);

    if (result.valid) {
        console.log(JSON.stringify(result.feature, null, 2));
    } else {
        console.log(result.errors);
    }

    console.log("-------------------------");

});